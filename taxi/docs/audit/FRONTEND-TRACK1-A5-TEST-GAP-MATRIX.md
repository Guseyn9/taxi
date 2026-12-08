# Track 1 — A5 test-gap matrix

Date: 2026-12-06  
Pinned source: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`  
Execution evidence: A2 Actions run #5, `47634795785` (Jest 51 suites / 412 tests passed).

## 1. Inventory basis

The recursive Git tree at the pinned source contains 51 Jest test files under `taxi/src` and 12 Playwright spec files under `taxi/e2e`. A2 confirms that the Jest suite executes successfully. The counts are not coverage percentages and do not prove that every business path is asserted.

The mapping below combines the pinned test-file inventory, the targeted coverage reconciliation and the already documented lifecycle/security reports. It identifies missing acceptance tests; it does not add or modify application tests on the audit branch.

## 2. Required A5 scenarios

| A5 target | Existing relevant coverage | Remaining test gap / acceptance test to add on an implementation branch | Status |
|---|---|---|---|
| Passenger Chat WebSocket lifecycle | `ReconnectingWebSocketClient.test.js` covers generic message delivery, reconnect and stop; `PassengerChannelBoundary.test.js` covers the channel boundary | No dedicated Chat feature test for connect/auth, message send/receive, reconnect after role/account change, duplicate delivery, unread state, failure handling or server readback. Add Chat-specific tests using the real gateway contract, with a deterministic WebSocket test server. | GAP CONFIRMED |
| Rating payload, error, retry and readback | No rating-named Jest test or Rating-specific Playwright spec in the pinned inventory; `PassengerSurface.test.js` only checks allowed actions | Add tests for exact stars/comment/tip payload, HTTP and HTTP-200 business errors, timeout/ambiguous response, duplicate submission/idempotency, retry policy, durable backend readback and UI recovery. The modal must not close as successful before the result is known. | GAP CONFIRMED |
| Waiting-time and customer-price business errors | `alongTheWaySchedule.test.ts` tests local schedule phases; `orderFormResolvers.test.js` tests order-form mode resolution; generic `backendError.test.js` covers error normalization | No targeted request/response tests for waiting-time extension or price mutation, especially HTTP-200 business-error envelopes, rejected values, authority/expiry, rollback and displayed-state reconciliation. Add API adapter + Redux/UI tests with positive and negative responses. | GAP CONFIRMED |
| Candidate fallback consistency | `orderDecisionMatrix.test.ts`, `orderDecisionTracker.test.ts` and `alongTheWayCandidate.test.ts` cover driver-side decision helpers and along-the-way candidate calculations; `uiFsm.test.js` covers passenger FSM derivation | These do not establish that passenger fallback selection, VotingForm and PassengerLiveOrder resolve the same selected driver after fallback, reload or stale localStorage. Add paired passenger/driver state tests and a two-context E2E readback scenario. | GAP CONFIRMED |
| Passenger completion and post-trip state | `uiFsm.test.js` derives a Finished presentation; `trip-finish.spec.ts` verifies driver UI → backend Finished | No E2E proving that a separate passenger context observes Finished, leaves active order, reaches rating/history, and recovers correctly after reload. Add one same-`b_id` passenger/driver completion scenario. | GAP CONFIRMED |
| Simultaneous terminal commands | `DriverCommandCompletionWaiter.test.js` covers duplicate waiter reuse, timeout and terminal status; `FsmTaxiCommandTransport.test.js` covers idempotent intent envelopes and duplicate responses | No integration test for concurrent finish/cancel or finish/interrupt commands against the same order, including backend winner, loser response, exactly-one terminal state, readback and retry after ambiguous timeout. Add a deterministic two-client race test. | GAP CONFIRMED |
| Two-context Passenger↔Driver synchronization | Playwright specs cover Standard, Voting, Offer, SOS, passenger creation, passenger-driver flow and trip finish/interruption; unit tests cover `refreshOrder`, ready-order polling and passenger FSM projection | Coverage is scenario-specific: TEST-E2E-009 covers the form-to-driver path for Standard; several other order-mode specs use API-created fixtures. No single full UI-originated matrix proves both roles remain synchronized through all terminal/reload transitions for all three order modes. Add a parameterized two-context matrix with backend readback. | PARTIAL |
| Reload and account-switch recovery | `ReconnectingSnapshotTransport.test.js`, `ReconnectingWebSocketClient.test.js`, `readyOrdersPolling.test.js`, `refreshOrder.test.js` cover generic reconnect/polling/readback mechanics | No dedicated auth/session/account-switch regression proves that persisted order, phone, driver and selected-order state cannot leak across users after logout/login, tab reload or reconnect. Add two-account browser-context tests, including stale localStorage and expired-token paths. | GAP CONFIRMED |

## 3. A2 execution result applied to A5

A2 is complete on the exact pinned source SHA:

- Node `v24.22.3`, npm `11.19.1`.
- Jest: 51 suites / 412 tests passed.
- TypeScript: `npx --no-install tsc --noEmit`, exit 0.
- Vercel-configured production build: exit 0, build folder ready; warnings remain.
- Evidence artifact: `audit-a2-pinned-47634795785-1`.

This proves the existing suite executes. It does not close the scenario gaps in the table.

## 4. Related live E2E stability evidence

Pinned-source E2E run #178 (run ID `41352348603`) finished green with 19 passed and 2 flaky retries. The workflow has `retries: 1` in CI; two failed attempts were retried successfully. This is not a no-retry stability pass. The artifact expired after seven days; see [Playwright artifact privacy/retention review](./FRONTEND-TRACK1-PLAYWRIGHT-ARTIFACT-RETENTION-REVIEW.md).

No new E2E run was started for this A5 mapping. The shared gruzvill test accounts/backend were not touched.

## 5. A5 disposition

**A5 GAP IDENTIFICATION: CLOSED. A5 TEST IMPLEMENTATION/EXECUTION: OPEN.**

The gap inventory is complete. The pilot-wide acceptance plan is now recorded in [PILOT-TEST-COVERAGE-PLAN.md](./PILOT-TEST-COVERAGE-PLAN.md). That plan explicitly separates isolated tests, contract tests, live Gruzvill browser E2E, production-mode physical-device acceptance and operator rehearsal.

### Correction: what existing live E2E does and does not prove

The existing Playwright suite runs the real frontend against the live Gruzvill API; business endpoints are not mocked according to `e2e/README.md` and `playwright.config.ts`. TEST-E2E-009 creates a Passenger order through the UI and drives the same `b_id` through the Driver UI, with independent backend readback. It is therefore incorrect to characterize the entire suite as a mocked-backend or simulated-backend suite.

That evidence is not equivalent to normal production dispatch acceptance. Playwright supplies geolocation programmatically. The Driver app has an emulator-only visibility gate and the test setup can use `driverEmulator=1` / external-emulator mode to expose real backend orders. The separate `driver-emulator` can also generate synthetic demand and driver activity. These are test-mode conditions, not backend mocks, but they mean ordinary driver discovery and physical-device GPS have not been proven by those runs. API-fixture specs also do not prove UI-originated order creation.

Consequently:
- Existing Playwright runs count as **live-backend browser integration evidence** for the paths actually exercised.
- They do not count as **emulator-free production dispatch evidence** unless the run proves all emulator modes/flags/processes are absent and normal driver visibility is used.
- They do not count as **physical GPS/device evidence** when browser geolocation is injected.
- Each spec must be classified by order creation source, actor UI actions, API setup/readback/cleanup, emulator flags, mocked endpoints and backend assertions.

### Remaining execution

New regression tests belong in an approved implementation branch, not this audit branch. No application source, tests, manifests, lockfiles, CI or deployment settings were modified here.

A3 remains a prerequisite for tenant-backed acceptance: pin the backend deployment fingerprint, confirm current test-account ownership/scope and coordinate a live run window. A6 requires deterministic test-order isolation and three consecutive passes with retries disabled for each critical scenario. The physical-device and operator layers in the coverage plan remain unperformed.
