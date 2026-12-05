---
title: "Idempotency keys make retries safe"
description: "A client that retries a payment request can charge twice. A stored key per request fixes that, and it takes one table."
pubDate: 2026-12-05
tags: ["backend", "apis"]
---
A client sends a request, the network drops the response, and the client sends it again. If the request was `POST /payments`, the customer may now be charged twice. The server saw two requests and did what it was told.

The fix is not a smarter client. It is a key that lets the server recognise the second request as the first.

## The contract

The client generates a unique key per logical operation and sends it in a header:

```http
POST /payments
Idempotency-Key: 6f1c0a52-3d1e-4b8e-9a35-0c1f2a7d5e11
Content-Type: application/json

{"amount": 4200, "currency": "EUR"}
```

The server promises that two requests with the same key and the same body produce one effect and the same response. A request with the same key and a different body is a client bug, and the server rejects it with `422`.

## One table

```sql
CREATE TABLE idempotency_keys (
  key          text PRIMARY KEY,
  request_hash text NOT NULL,
  status       int,
  response     jsonb,
  created_at   timestamptz NOT NULL DEFAULT now()
);
```

The primary key does the real work. Two concurrent requests with the same key race to insert the row, and the database lets exactly one win.

## The handler

1. Insert the key with `status` null. If the insert conflicts, load the existing row.
2. If the stored `request_hash` differs from this request, return `422`.
3. If the row has a `status`, the first request finished. Return the stored response unchanged.
4. If `status` is still null, the first request is in flight. Return `409` and let the client retry after a short delay.
5. Otherwise run the operation, then store the status and the response in the same transaction as the operation's own writes.

Step 5 is the one that matters. If the operation commits but the key does not, a retry runs the operation again. Keep both in one transaction and a crash leaves neither.

## What it does not cover

An operation that calls another service, such as a card processor, cannot join your transaction. Pass your key through as that service's own idempotency key, so the same guarantee holds one hop further.

Keys also need an expiry. A day is enough for retries to settle. A scheduled job that deletes older rows keeps the table small.
