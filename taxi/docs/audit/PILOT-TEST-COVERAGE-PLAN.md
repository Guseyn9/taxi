# Pilot test coverage plan — Passenger / Driver / live Gruzvill

Date: 2026-12-08  
Repository: `Guseyn9/taxi`  
Audit branch: `audit/frontend-inventory`  
Application baseline used for the audit: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`  
Plan status: **DEFINED; implementation and execution not yet performed**

## 1. Purpose and acceptance principle

This plan defines the minimum evidence required to admit the first real taxi pilot. It is not a statement that the tests already exist or pass.

The pilot includes all three order modes: **Standard, Voting and Offer**. The critical application-controlled journey ends at physical passenger pickup. Before pickup, the system must create the correct order, expose it to eligible drivers, collect candidate/offer responses, select and authoritatively assign the intended vehicle, and keep Passenger and Driver views consistent. A defect that loses, misroutes, falsely confirms or corrupts this pre-pickup journey is NO-GO.

Cash settlement is outside the app: offline meter or oral agreement at boarding. App fare calculation and post-trip bookkeeping are not pilot admission gates. Boarding-code registration after pickup may use the agreed verbal fallback. Do not expand the test gate to post-pickup functions unless they create a safety, authorization, cross-order or live-operation failure.

## 2. Corrected description of the existing E2E environment

The existing Playwright suite is **not a backend mock suite**. It launches the real frontend and sends business requests to the live Gruzvill API:

`https://ibronevik.ru/taxi/c/gruzvill/api/v1`

The repository's `taxi/e2e/README.md` and `taxi/playwright.config.ts` state that business endpoints are not stubbed; the documented network mock is map tiles. TEST-E2E-009 creates an order through the Passenger UI, then processes that same `b_id` through the Driver UI and independently reads backend state.

However, this does **not** prove the complete production dispatch path:

- Test browser geolocation is supplied programmatically by Playwright; this is not physical-device GPS evidence.
- The Driver application has an emulator-only visibility gate. The existing E2E setup uses the `driverEmulator=1` / external-emulator switch where required to expose real backend orders to the Driver UI. This is a test-mode bypass of the normal visibility gate, not a mock backend.
- The separate `driver-emulator` / browser emulator can generate test demand, simulated driver activity and coordinates. Any test using it proves only the parts actually left real; it cannot be counted as proof of ordinary driver discovery/dispatch or real GPS.
- A test that uses an API fixture to create or assign an order proves the downstream UI/lifecycle only; it does not prove UI order creation or natural dispatch. The existing README explicitly distinguishes API-fixture tests TEST-E2E-002…007 from UI-originated TEST-E2E-008/009.

Therefore the current E2E evidence is valuable live-backend integration evidence, but it is not sufficient by itself for pilot admission. This plan adds an explicit **normal-mode, no-emulator, real-device dispatch acceptance layer**.

## 3. Test environment profiles — keep evidence separate

| Profile | Environment | What it can prove | What it cannot prove |
|---|---|---|---|
| U — isolated unit/component | Jest, deterministic fakes | reducers, projections, decision rules, error handling, race handling at component boundary | backend behavior, real dispatch |
| C — contract/integration | API adapter against controlled contract server or recorded schemas; deterministic WebSocket server | request/response mapping, HTTP/business errors, retries, idempotency and state reconciliation | production tenant configuration and real dispatch |
| L — live tenant browser E2E | Playwright, live Gruzvill API, separate Passenger/Driver contexts, API readback | real frontend/API integration and backend state transitions for the exercised path | physical GPS, normal dispatch if emulator gate is bypassed, production device delivery |
| P — production-mode device acceptance | actual pilot build/channel, physical Passenger and Driver devices, emulator features disabled, normal account/device setup, live backend | real discovery, device GPS, notifications/polling, deployed build/cache behavior and real operational journey | broad statistical reliability from a small sample |
| O — operator/field rehearsal | named operator, real test participants and controlled test orders | human workflow, manual fallback, recovery, operational observability | code-path completeness outside rehearsed cases |

Every test result must carry a profile label. A green U/C/L result must never be reported as P evidence.

## 4. Pilot coverage matrix

Priority definitions:
- **P0 / NO-GO** — required before any public pilot demand.
- **P1 / pilot monitoring** — required only if the feature is enabled; otherwise it must be hidden/disabled and verified unreachable.
- **P2 / deferred** — not required for this pilot under the agreed scope.

| ID | Area | Required scenarios and assertions | Profile | Gate |
|---|---|---|---|---|
| PILOT-01 | Build and runtime identity | Record deployed frontend build ID, backend release/build fingerprint, tenant, API base, app channel and device OS; prove the tested artifact is the artifact used by pilot devices | P | P0 |
| PILOT-02 | Normal driver visibility / dispatch | With all emulator modes and flags OFF, a real Passenger UI order appears for an eligible real Driver account through the ordinary production path; no query flag, emulator identity, training marker, synthetic order or API assignment. Verify eligible driver sees it and ineligible driver does not | P + L | P0 |
| PILOT-03 | Real GPS | Physical Driver device publishes its own location; verify permission denied, approximate/precise permission, stale fix, background/resume, network loss/recovery and identity/vehicle binding. Confirm no browser-injected or emulator coordinate source | P | P0 if automated dispatch uses GPS; otherwise tested manual fallback is required |
| PILOT-04 | Standard mode | Passenger creates via UI; backend persists canonical Standard type; eligible driver sees same order; accepts; backend confirms exactly intended driver/vehicle; Passenger sees authoritative assignment | L + P | P0 |
| PILOT-05 | Voting mode | Passenger creates via UI; at least two distinct real driver accounts see the same order; both candidate responses are persisted; Passenger selects one; selected vehicle/driver is authoritatively assigned; losing candidate is not shown as assigned; reload preserves the result | L + P | P0 |
| PILOT-06 | Offer mode | Passenger creates via UI; at least two distinct drivers submit offers; exact offer terms are shown; Passenger selects one; backend assignment matches selected offer; rejection/cancellation returns or closes order according to contract | L + P | P0 |
| PILOT-07 | Cross-role state synchronization | For each mode, on one `b_id`, verify Passenger and Driver see the same authoritative states at creation, candidate/offer, selection, assignment, driver en route and arrival/pickup boundary. Compare UI with independent backend readback | L + P | P0 |
| PILOT-08 | Candidate fallback and stale selection | Primary candidate unavailable/rejects; fallback candidate is selected consistently by PassengerLiveOrder, VotingForm and backend; reload, stale localStorage and delayed response cannot restore the wrong candidate | U + C + L | P0 |
| PILOT-09 | Pre-pickup command reliability | Double-click, duplicate request, delayed response, timeout after server commit, retry, stale client and competing accept/select actions. Exactly one authoritative assignment; unknown result is reconciled before retry; never show false success | U + C + L | P0 |
| PILOT-10 | Order isolation and authorization | Passenger A cannot read/cancel/change Passenger B order; Driver A cannot accept or mutate an ineligible order; account switch clears previous order/phone/driver selection; expired token and logout cannot leak state | C + L + P | P0 |
| PILOT-11 | Driver eligibility and vehicle | Wrong/ineligible car class, inactive/offline driver, banned/unverified status as defined by backend contract, wrong city/polygon/time/distance constraints. Prove backend and UI agree on eligibility and selected vehicle | C + L + P | P0 |
| PILOT-12 | Passenger cancellation before assignment | Passenger cancels through UI; order becomes unavailable to drivers and is authoritatively closed; stale driver screen cannot accept it | L + P | P0 |
| PILOT-13 | Driver decline / selected-offer fallback | Selected driver declines or becomes unavailable before pickup; order reopens or moves to the defined safe state; Passenger never sees stale assignment as confirmed | L + P | P0 |
| PILOT-14 | Reload, reconnect, background/resume | Both roles reload, lose connectivity, regain connectivity or resume suspended app before pickup; recover authoritative order and assignment or provide safe recovery; no duplicate order/assignment | U + C + L + P | P0 |
| PILOT-15 | Cache and mixed-version protection | Cold/warm cache, open old tab during deploy, resume suspended client, interrupted asset update, rollback, service worker update if present; incompatible client cannot create/accept/assign orders | C + P | P0 |
| PILOT-16 | Service pause / maintenance | Operator pauses service; both roles see current notice; new creation/publication/acceptance blocked server-side; active accepted orders remain accessible and uncorrupted; resume works | C + L + O | P0 |
| PILOT-17 | Operator fallback and incident response | Operator can identify order by ID, contact parties, manually coordinate dispatch if approved, mark/communicate outage, restore service and reconcile state. No unsupported manual operation may silently assign a vehicle | O + P | P0 |
| PILOT-18 | Observability | Correlate order lifecycle events by `b_id`, mode, event time, actor role, result/error class, client build and tenant. Distinguish created, exposed, candidate, selected, assigned, arrived and pickup. No tokens, passwords, OTPs or boarding codes in logs | C + P + O | P0 |
| PILOT-19 | Passenger Chat | Connect/auth, send/receive, reconnect, duplicate delivery, unread and account boundary | U + C + L | P1 if enabled; otherwise disable/hide |
| PILOT-20 | Rating | Exact stars/comment/tip payload, HTTP and business errors, ambiguous timeout, duplicate submission, retry and durable readback | U + C + L | P1 if enabled; otherwise disable/hide |
| PILOT-21 | Waiting time / customer price changes | Valid/invalid values, HTTP-200 business errors, authority/expiry, rollback and UI reconciliation | U + C + L | P1 only if these actions are enabled before pickup; otherwise disable/hide |
| PILOT-22 | Post-pickup lifecycle / boarding code | Start/finish/cancel state bookkeeping, boarding-code UI and verbal fallback. Verify it cannot mutate a different order or compromise safety/authorization | L + O | P1 monitor; only cross-order/safety/authorization defect escalates to P0 |
| PILOT-23 | Cash settlement | Verify pilot instructions state offline meter or oral agreement at boarding; record complaints/disputes. No app fare calculation gate | O | P2 |
| PILOT-24 | Registration and uploads | If self-registration/document upload is enabled, validate file type/size, server-side checks, private ACL and onboarding authorization. Otherwise disable public registration/upload and verify inaccessible | C + P + O | P1 conditional |

## 5. Minimum executable suite to be delivered

### 5.1 Unit and component tests (U)

Keep the existing Jest suite and add focused tests for the uncovered logic:

1. Candidate fallback consistency and stale selection.
2. Passenger and Driver state projection from the same canonical backend snapshot.
3. Duplicate/ambiguous command completion and exactly-once local effects.
4. Logout/account switch, stale localStorage and expired-token recovery.
5. Waiting-time/price error envelopes if enabled.
6. Chat and Rating contract handling if enabled.

A test must assert observable business outcomes, not merely that a helper was called. Add regression mutation checks for critical branches where practical: deliberately break fallback selection, stale state clearing or error reconciliation and prove the test fails.

### 5.2 Contract/integration tests (C)

Use deterministic controlled responses; do not call production to manufacture error conditions.

- Success, validation rejection, authorization rejection, HTTP error, HTTP-200 business error, timeout before response, timeout after server commit, duplicate request and stale readback.
- Confirm exact request payload and canonical response interpretation for Standard, Voting and Offer.
- Verify command idempotency and the rule for reconciling unknown outcomes before retry.
- Verify authorization by role and order ownership.
- Use a deterministic WebSocket test server for Chat if Chat is enabled.

### 5.3 Live Gruzvill E2E (L)

Retain the existing tests as live-tenant integration tests. Add or extend:

- UI-originated Passenger creation and two-context Driver handling for **all three** modes.
- Passenger cancellation before assignment.
- Driver decline/fallback for Offer and Voting.
- Passenger/Driver synchronized readback for selection and assignment.
- Reload/reconnect on both roles.
- Concurrent terminal/pre-pickup command race tests on isolated test orders.
- Full artifact redaction review before storing traces or screenshots.

API may be used for authentication, setup, independent readback and cleanup. API must not perform the business action whose UI is under test. Every API-created fixture must be labeled as a fixture and cannot count as UI creation coverage.

### 5.4 Production-mode device acceptance (P) — mandatory missing layer

Run against the exact pilot deployment and tenant using physical devices and ordinary production configuration:

- Remove `driverEmulator=1`, `extEmulator`, emulator localStorage flags, browser emulator and external `driver-emulator` process.
- Verify emulator-only gate is not bypassed by a test flag and that normal driver order discovery works.
- Use real GPS from the physical Driver device; do not use Playwright geolocation overrides.
- Use actual Passenger and Driver app delivery channel, including installed build, permissions, push/polling behavior, background/resume and update path.
- Exercise Standard, Voting and Offer with two or more distinct driver accounts where relevant.
- Capture backend readback and client build/runtime evidence for every order.
- Repeat once with poor connectivity and once after app restart/reload.

If the pilot product requires dispatch to be automated, this layer is an absolute P0 gate. If the operator explicitly accepts supervised/manual dispatch, document the exact manual procedure, disable the unverified automatic path and rehearse it with the operator before launch. A manual fallback cannot be assumed merely because an automated path failed.

## 6. Execution sequence and dependencies

| Phase | Work | Exit evidence |
|---|---|---|
| 0 — pin environment | Confirm current application commit, backend deployment fingerprint, tenant, API endpoint, build channel, operator, test account ownership and coordinated run window | Signed test manifest; no unknown backend version |
| 1 — classify current suite | Tag every existing spec as API-fixture or UI-originated; record emulator flags, geolocation source, real/mocked endpoints, actor accounts, state-changing operations and cleanup | Per-spec evidence map |
| 2 — close A5 unit gaps | Candidate fallback, state synchronization, races, account switch; feature-specific Chat/Rating/price tests only if enabled | Focused Jest results, mutation/regression evidence |
| 3 — close contract gaps | API payload/error/idempotency/auth and timeout-after-commit cases | Contract test report |
| 4 — extend live E2E | UI-originated three-mode matrix, two contexts, backend readback, safe cleanup, no hidden emulator actions | L run results, no retries for stability qualification |
| 5 — device acceptance | Normal mode, physical GPS, actual deployment, all three modes, connectivity/restart/cache checks | P evidence bundle and operator sign-off |
| 6 — pilot rehearsal | Planned maintenance pause, outage, dispatch fallback, active-order recovery, support contact and daily review | O checklist signed by operator |
| 7 — go/no-go | Evaluate every P0 gate; verify disabled P1 features are unreachable; record residual risks and owners | Explicit GO or NO-GO decision |

Do not run mutating live-tenant tests concurrently. Use a dedicated test-order naming/identification convention, one coordinated run window, preflight active-order snapshot and post-run cleanup/readback. Do not use CI retry success as evidence of stability.

## 7. Stability and quality thresholds

- All P0 scenarios pass on the exact pinned frontend and backend deployment.
- For every critical live E2E scenario: **three consecutive isolated passes with retries disabled**. Any failure resets the sequence after root-cause classification; do not hide it with retries.
- No test may pass solely because the UI changed optimistically. Assert the backend state independently and then assert both role UIs.
- No unexplained cleanup failure or residual active test order.
- No false-positive success on timeout/ambiguous response.
- No secret-bearing artifacts. Traces are disabled unless inspected and proven safe; redact screenshots, HTML/JSON reports and error context.
- All three order modes pass in normal production mode on physical devices. A live-browser run with emulator bypass is not a substitute.
- Every P0 test has a named owner, reproducible setup, explicit expected backend state, and cleanup.
- A2's 51 Jest suites / 412 passing tests remain baseline evidence only; they do not satisfy the new scenario requirements.

## 8. Pilot NO-GO conditions

Any one of the following blocks launch:

1. A new order is lost, duplicated, exposed to an ineligible driver, or routed to the wrong driver/vehicle before pickup.
2. Standard, Voting or Offer can falsely report selection/assignment success.
3. Passenger and Driver disagree on the authoritative assigned driver/vehicle and no safe operator recovery exists.
4. Normal-mode Driver cannot discover an eligible real order in the actual deployed configuration, and no explicitly approved, rehearsed manual fallback exists.
5. Real GPS/dispatch is required but unverified or can use stale/wrong-user location.
6. Cross-account/order access or command authorization is not enforced.
7. Duplicate, racing or ambiguous commands can create conflicting assignments or corrupt pre-pickup order state.
8. A stale/mixed frontend can create or accept orders incompatibly.
9. Operator cannot stop new demand during outage or preserve active orders.
10. A P1 feature remains reachable despite being excluded from the pilot, or its failure can affect a P0 journey.

## 9. Current evidence and open work

| Item | Current status |
|---|---|
| Jest baseline | 51 suites / 412 tests passed on pinned source; not sufficient for pilot coverage |
| Existing Playwright | 12 specs; live Gruzvill API; business endpoints not mocked per repository README/config |
| UI-originated full cross-role flow | TEST-E2E-009 covers Standard to Started on one `b_id`; TEST-E2E-008 covers UI creation without full driver path |
| Voting / Offer | Existing mode specs exist, but they must be audited individually for API-fixture versus UI-originated creation and normal-mode visibility |
| Emulator-free ordinary dispatch | Not established by current evidence |
| Physical GPS / installed-device behavior | Not established by current Playwright evidence |
| A5 identified test gaps | Candidate fallback, terminal races, passenger completion, all-mode two-context parity, account-switch recovery, Chat, Rating, wait-time/price |
| Backend deployed version | Not pinned in the reviewed evidence |
| No-retry stability | Historical E2E run had two flaky retries; three consecutive no-retry passes not established |
| Device/field acceptance | Not performed |
| Plan execution | Not started by this document |

## 10. Completion definition

The **coverage plan is complete** when the matrix, environment profiles, execution order and GO/NO-GO criteria are agreed and versioned.

The **pilot test programme is not complete** until the P0 test implementation, live runs, physical-device acceptance and operator rehearsal have produced the evidence in this document.

This file is a test plan only. It does not modify application code, test code, CI workflows, production configuration or the live Gruzvill tenant.
