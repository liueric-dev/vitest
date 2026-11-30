---
title: slowTestThreshold | Config
outline: deep
---

# slowTestThreshold <CRoot />

- **Type:** `number`
- **Default:** `300`
- **CLI:** `--slow-test-threshold=<number>`, `--slowTestThreshold=<number>`

The number of milliseconds after which a test or suite is considered slow and reported as such in the results.

The time a suite spends before and after its tests (in `beforeAll`, `afterAll`, `aroundAll`, and cleanup functions returned from `beforeAll`) is also reported as a separate `beforeAll` or `afterAll` line when it exceeds this threshold.
