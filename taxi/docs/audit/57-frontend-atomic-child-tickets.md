# Stage 57 — atomic frontend implementation and evidence tickets

## 1. Scope and baseline

- Repository: `Guseyn9/taxi`
- Branch: `audit/frontend-inventory`
- Parent map: [55-frontend-problem-to-fix-task-mapping.md](./55-frontend-problem-to-fix-task-mapping.md)
- Boundary validation: [56-frontend-task-coverage-and-boundary-validation.md](./56-frontend-task-coverage-and-boundary-validation.md)
- Source inputs: [problem register](./FRONTEND-PROBLEM-REGISTER.md), [attribute matrix](./FRONTEND-PROBLEM-ATTRIBUTES.md), [observation crosswalk](./FRONTEND-OBSERVATION-MAP.md), stages 01–54.
- Source application baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- This stage decomposes only the 17 parent work packages marked split-required in Stage 56. It does not rewrite the 44-parent backlog or change FRP IDs, priorities, evidence grades or status.

## 2. Decomposition rules

1. Each child ticket is tied to one FRP ID. Parent IDs remain grouping references only.
2. Problem title, type, priority, evidence grade, affected role/operation, dependency/evidence owner and closure evidence are copied from the existing register/attribute matrix. They are not reclassified here.
3. Source observations and report links come from the observation crosswalk. Where the crosswalk contains multiple observations for one FRP, all are retained.
4. “Affected role” is not treated as the implementation owner. Individual owners are unassigned because the reviewed sources do not establish repository ownership.
5. Dependency/evidence owner is not assumed to be the implementation owner. External, backend, tenant, deployment and product decisions remain explicit gates.
6. A child ticket closes only its own FRP after the evidence stated in the attribute matrix is produced. A parent work package cannot be closed by partial child completion.
7. Original conditional priority language is preserved verbatim. No hours/effort estimates are made.
8. No application code, tests, manifests, lockfiles, CI or deployment files are changed.

## 3. Coverage summary

| Measure | Result |
|---|---:|
| Split-required parent work packages | 17 |
| Child tickets created | 84 |
| FRP IDs represented | 84 |
| Child tickets per FRP | 1:1 |
| Owners assigned | 0 — ownership evidence absent |
| Effort estimates | 0 — intentionally deferred |
| Implementation performed | No |

## 4. Child ticket register

## FE-T006 — FRP-015 registration requirement map; FRP-016 document-type selector mapping; FRP-017 pre-approval vehicle payload

### FE-CH-001 — FRP-015: Driver registration requirements depend on a runtime requirement map

- **Parent:** FE-T006
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Operator / deployment or platform maintainer — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime; Product owner decision
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md)
- **Source observation(s):**
1. DRV-FORM-01 registration requirement map
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — Registration requirement-map behavior has no dedicated registration test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-015; it does not close sibling FRPs in FE-T006 or any separate backend/deployment gate.

### FE-CH-002 — FRP-016: Driver document-type selector is populated from vehicle models

- **Parent:** FE-T006
- **Problem type:** Product / API contract decision
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Browser/device/provider runtime; Product owner decision
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md)
- **Source observation(s):**
1. DRV-FORM-02 document type selector source
- **Acceptance evidence:** Record an approved, versioned product/API decision, then add a test that asserts the accepted behavior.
- **Existing test-path disposition (pinned baseline):** None identified — Document-type selector/product mapping has no dedicated test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-016; it does not close sibling FRPs in FE-T006 or any separate backend/deployment gate.

### FE-CH-003 — FRP-017: Driver registration sends a vehicle object before approval

- **Parent:** FE-T006
- **Problem type:** Evidence / acceptance gate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Driver — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Product owner decision
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md)
- **Source observation(s):**
1. DRV-FORM-03 vehicle object sent before approval
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** None identified — Pre-approval vehicle payload has no dedicated registration contract test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-017; it does not close sibling FRPs in FE-T006 or any separate backend/deployment gate.

## FE-T007 — FRP-018 multi-request profile-save consistency; FRP-019 upload-response validation

### FE-CH-004 — FRP-018: Driver profile save spans multiple requests without atomic completion

- **Parent:** FE-T007
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Send a frontend API mutation/read and interpret its response
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md)
- **Source observation(s):**
1. DRV-FORM-04 multi-request non-atomic profile save
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — Multi-request profile-save atomicity has no dedicated test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-018; it does not close sibling FRPs in FE-T007 or any separate backend/deployment gate.

### FE-CH-005 — FRP-019: Driver document upload response is not surfaced as an explicit failure when expected ID is absent

- **Parent:** FE-T007
- **Problem type:** Security / privacy control
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md)
- **Source observation(s):**
1. DRV-FORM-05 upload response handling
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — Missing upload ID/error handling has no dedicated test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-019; it does not close sibling FRPs in FE-T007 or any separate backend/deployment gate.

## FE-T010 — FRP-024 local Finish precondition; FRP-026 optimistic cancellation; FRP-027 Map Finish failure; FRP-030 duplicated lifecycle handlers; FRP-031 cancellation-modal concurrency; FRP-033 rating-modal submission lifecycle; FRP-073 command/transition boundary; FRP-076 Start/along-the-way error handling

### FE-CH-006 — FRP-024: Driver Finish action depends on a local started timestamp

- **Parent:** FE-T010
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Driver — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Backend/API contract or runtime readback
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md)
- **Source observation(s):**
1. DRV-ACT-05 local started timestamp precondition
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/e2e/trip-finish.spec.ts` — Related lifecycle command and Finish journey coverage; no assertion for the local `c_started` precondition
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-024; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-007 — FRP-026: Driver cancellation can update local presentation optimistically before server confirmation

- **Parent:** FE-T010
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 lifecycle track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Backend/API contract or runtime readback
- **Source report(s):** [04 driver forms](./04-driver-forms-and-actions.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md)
- **Source observation(s):**
1. DRV-ACT-07 optimistic driver cancellation; TERM-24-01 navigate before command resolves
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/driverSelfCancel.test.ts`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/e2e/trip-interruption.spec.ts` — Guarded helper and cancellation journeys are covered; modal's fire-and-forget request/navigation sequence is not directly tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-026; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-008 — FRP-027: Driver Map Finish failure is treated as completion for navigation/context closure

- **Parent:** FE-T010
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 lifecycle track
- **Evidence grade:** Needs source-level confirmation
- **Affected role/operation:** Driver — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Browser/device/provider runtime
- **Source report(s):** [05 page flows](./05-page-flows-and-action-gates.md), [07 Platform Interface](./07-platform-interface-fsm-legacy.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md), [37 error propagation](./37-backend-error-propagation-to-ui.md)
- **Source observation(s):**
1. FLOW-01, PI-07, TERM-24-04, UI-37-01 same Map Finish failure path
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** `taxi/e2e/trip-finish.spec.ts`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js` — Successful Finish is covered; Map Finish rejection followed by navigation/context closure is not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-027; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-009 — FRP-030: Lifecycle handlers are independently implemented across the detailed Order page, map primary action and CardModal

- **Parent:** FE-T010
- **Problem type:** Architecture / integration boundary
- **Original priority:** P1 lifecycle track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Browser/device/provider runtime; Automated or controlled acceptance test
- **Source report(s):** [05 page flows](./05-page-flows-and-action-gates.md)
- **Source observation(s):**
1. FLOW-04 independently implemented lifecycle handlers across detailed Order page, map primary action and CardModal
- **Acceptance evidence:** Define the accepted boundary and operation contract; add contract tests for every supported caller/path.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; `taxi/e2e/driver-boarding.spec.ts`, `taxi/e2e/trip-finish.spec.ts`, `taxi/e2e/trip-interruption.spec.ts` — Gateway/command and selected lifecycle journeys are covered; no CardModal component test or cross-caller parity contract test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-030; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-010 — FRP-031: Passenger cancellation modal can close while its request is still in flight

- **Parent:** FE-T010
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger — Create, calculate, display or confirm an order price
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [05 page flows](./05-page-flows-and-action-gates.md)
- **Source observation(s):**
1. FLOW-06 cancel modal closes during request
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/e2e/standard-order-cancel-before-assignment.spec.ts`; `taxi/e2e/offer-passenger-cancel.spec.ts`; `taxi/e2e/passenger-sos.spec.ts` — Cancellation flows are covered; closing the cancellation modal while its request is in flight is not directly asserted
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-031; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-011 — FRP-033: Rating modal closes before submission result is known

- **Parent:** FE-T010
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 lifecycle track
- **Evidence grade:** Needs source-level confirmation
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit passenger rating, tips or comment
- **Dependency / evidence owner:** Product owner decision
- **Source report(s):** [05 page flows](./05-page-flows-and-action-gates.md), [37 error propagation](./37-backend-error-propagation-to-ui.md)
- **Source observation(s):**
1. FLOW-08, UI-37-03 rating modal closes before request result
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — No Rating-specific Jest test or Rating Playwright spec; payload/error/retry/readback gap confirmed in A5
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-033; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-012 — FRP-073: Lifecycle command boundary and Arrived→Started semantics are distributed across role/mode branches

- **Parent:** FE-T010
- **Problem type:** Architecture / integration boundary
- **Original priority:** P1/P2 lifecycle track
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Product owner decision
- **Source report(s):** [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md)
- **Source observation(s):**
1. LIFE-34-01/02 lifecycle command boundary and mode-specific transition branches
- **Acceptance evidence:** Define the accepted boundary and operation contract; add contract tests for every supported caller/path.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/driverBoarding.test.ts`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverBoardingCommandPath.test.js`; `taxi/src/platform/adapters/__tests__/DriverBoardingProjection.test.js`; `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; `taxi/e2e/driver-boarding.spec.ts`, `taxi/e2e/voting-order.spec.ts` — Boarding and command completion have focused coverage; full authoritative transition parity across Standard/Voting/Offer remains external/integration work
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-073; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

### FE-CH-013 — FRP-076: Driver Start and along-the-way lifecycle failures are not consistently surfaced/recovered

- **Parent:** FE-T010
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 lifecycle track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [37 error propagation](./37-backend-error-propagation-to-ui.md)
- **Source observation(s):**
1. UI-37-02 Start rejection; UI-37-04 along-the-way failures suppressed
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; `taxi/e2e/trip-finish.spec.ts`, `taxi/e2e/trip-interruption.spec.ts`, `taxi/e2e/passenger-driver-flow.spec.ts` — Generic gateway rejection and selected terminal journeys are covered; detailed-page Start rejection and along-the-way failure recovery are not directly tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-076; it does not close sibling FRPs in FE-T010 or any separate backend/deployment gate.

## FE-T015 — FRP-034 detail/collection projection freshness; FRP-041 unconfirmed local candidate fallback; FRP-042 inconsistent selected-driver resolution

### FE-CH-014 — FRP-034: Full order-detail projection can mask newer collection data

- **Parent:** FE-T015
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 state-consistency track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Refresh order state and reconcile list/detail projections
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [06 state](./06-redux-saga-state-ownership.md), [23 cross-role sync](./23-cross-role-order-state-synchronization.md), [38 polling](./38-order-polling-stale-data-and-recovery.md)
- **Source observation(s):**
1. STATE-01/02, SYNC-23-03, UI-38-03 stale detail/collection precedence
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/state/orders/__tests__/refreshOrder.test.js`; `taxi/src/platform/adapters/__tests__/FsmOrderSnapshotTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js` — Direct test asserts newer list partial can coexist with stale full `value`; broader projection precedence/reconciliation is not fully covered
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-034; it does not close sibling FRPs in FE-T015 or any separate backend/deployment gate.

### FE-CH-015 — FRP-041: Passenger local candidate fallback can display a driver as selected without confirmed backend assignment/readback

- **Parent:** FE-T015
- **Problem type:** Evidence / acceptance gate
- **Original priority:** P1/P2 functional track
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Driver — Use the feature represented by the title; exact user action and component are in the cited source observation
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Automated or controlled acceptance test
- **Source report(s):** [16 passenger mutations](./16-passenger-mutations-and-test-coverage.md), [17 candidate fallback](./17-passenger-choice-fallback-consistency.md)
- **Source observation(s):**
1. PASS-16-01, PASS-17-01, PASS-17-04 local fallback can imply selected driver without backend readback
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/alongTheWayCandidate.test.ts`; `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`; `taxi/e2e/offer-order.spec.ts`, `taxi/e2e/voting-order.spec.ts` — Driver-side candidate filtering and passenger FSM are covered; unconfirmed Passenger selected-driver fallback/readback is not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-041; it does not close sibling FRPs in FE-T015 or any separate backend/deployment gate.

### FE-CH-016 — FRP-042: VotingForm and PassengerLiveOrder resolve the selected driver differently for the same local choice

- **Parent:** FE-T015
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [17 candidate fallback](./17-passenger-choice-fallback-consistency.md)
- **Source observation(s):**
1. PASS-17-02 VotingForm vs PassengerLiveOrder selected-driver resolution
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`; `taxi/src/platform/platform-interface/__tests__/PassengerSurface.test.js`; `taxi/e2e/offer-order.spec.ts`, `taxi/e2e/voting-order.spec.ts` — Surface/state and order-mode flows are covered; no paired assertion that VotingForm and PassengerLiveOrder resolve the same selected driver
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-042; it does not close sibling FRPs in FE-T015 or any separate backend/deployment gate.

## FE-T017 — FRP-014 passenger phone account scoping; FRP-038 unconditional account-boundary reset; FRP-039 selected/pending order reload recovery

### FE-CH-017 — FRP-014: Passenger phone persists across account boundaries on a shared browser

- **Parent:** FE-T017
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 within account-isolation track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / shared session — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Browser/device/provider runtime; Product owner decision
- **Source report(s):** [03 forms](./03-forms-and-validation.md), [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md), [39 session](./39-session-restoration-and-account-isolation.md)
- **Source observation(s):**
1. FORM-06, PASS-21-01, UI-39-04 passenger phone persistence across accounts
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — Persisted phone isolation across logout/login or account switch has no dedicated test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-014; it does not close sibling FRPs in FE-T017 or any separate backend/deployment gate.

### FE-CH-018 — FRP-038: Login/logout does not guarantee an unconditional account-boundary reset of order, modal and domain state

- **Parent:** FE-T017
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / shared session — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md), [22 driver recovery](./22-driver-reload-auth-and-map-recovery.md), [39 session](./39-session-restoration-and-account-isolation.md)
- **Source observation(s):**
1. AUTH-21-03, UI-39-01/02 account-boundary state cleanup and logout/login ordering
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified for account-boundary teardown — A5 confirms no same-context logout/login or two-account isolation test; generic reconnect/polling tests do not test domain-state reset
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-038; it does not close sibling FRPs in FE-T017 or any separate backend/deployment gate.

### FE-CH-019 — FRP-039: Passenger active/selected/pending order context is not fully restored after reload

- **Parent:** FE-T017
- **Problem type:** Product / API contract decision
- **Original priority:** P1/P2 account/recovery track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / shared session — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Product owner decision
- **Source report(s):** [19 passenger lifecycle](./19-passenger-order-lifecycle-end-to-end.md), [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md)
- **Source observation(s):**
1. Selected/pending order recovery and reload limitations
- **Acceptance evidence:** Record an approved, versioned product/API decision, then add a test that asserts the accepted behavior.
- **Existing test-path disposition (pinned baseline):** `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`; `taxi/src/platform/adapters/__tests__/LegacyReduxSnapshotProvider.test.js`; `taxi/src/platform/platform-interface/__tests__/PassengerSurface.test.js`; `taxi/e2e/offer-driver-decline.spec.ts`, `taxi/e2e/offer-passenger-cancel.spec.ts`, `taxi/e2e/passenger-sos.spec.ts` — UI projection and some reload-after-order journeys are covered; selected/pending order restoration and account/reload correlation are not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-039; it does not close sibling FRPs in FE-T017 or any separate backend/deployment gate.

## FE-T019 — FRP-090 ordinary Driver location publisher/runtime; FRP-091 stale GPS fix; FRP-092 timestamp/accuracy freshness contract; FRP-093 emulator sampler

### FE-CH-020 — FRP-090: Ordinary non-emulator Driver session has no source-visible location publisher

- **Parent:** FE-T019
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P0 pilot acceptance dependency
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Test operator / Driver emulator — Acquire, publish, refresh or consume driver location
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime
- **Source report(s):** [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md)
- **Source observation(s):**
1. UI-41-01 no ordinary Driver publisher
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/driverLocationLog.test.ts` — Diagnostic location logging only; no ordinary non-emulator Driver publisher/acquisition/send test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-090; it does not close sibling FRPs in FE-T019 or any separate backend/deployment gate.

### FE-CH-021 — FRP-091: Failed GPS read retains old fix and persisted map coordinates ignore age

- **Parent:** FE-T019
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Acquire, publish, refresh or consume driver location
- **Dependency / evidence owner:** Browser/device/provider runtime
- **Source report(s):** [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md)
- **Source observation(s):**
1. UI-41-02/03 stale GPS fix and persisted coordinates without age gate
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `driverLocationLog.test.ts`; `taxi/src/tools/driverRouteEmulator.test.ts` — Diagnostic loss/source-change and route-emulator model are covered; stale browser GPS fix retention/rejection is not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-091; it does not close sibling FRPs in FE-T019 or any separate backend/deployment gate.

### FE-CH-022 — FRP-092: Location request omits GPS freshness/accuracy metadata; consumer ignores snapshot timestamp

- **Parent:** FE-T019
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and Driver / API or service boundary — Acquire, publish, refresh or consume driver location
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Browser/device/provider runtime; Product owner decision
- **Source report(s):** [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md), [42 location contract](./42-backend-location-contract-and-dispatch-dependency.md)
- **Source observation(s):**
1. UI-41-04, UI-42-02 no freshness/accuracy in request; timestamp ignored
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js`; `taxi/src/platform/platform-interface/__tests__/DriverPresentation.test.js` — Snapshot projection is covered; location request timestamp/accuracy and consumer freshness enforcement are not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-092; it does not close sibling FRPs in FE-T019 or any separate backend/deployment gate.

### FE-CH-023 — FRP-093: Emulator GPS sampler can retain an old point after jump/failures

- **Parent:** FE-T019
- **Problem type:** Test / verification gap
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Test operator / Driver emulator — Acquire, publish, refresh or consume driver location
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime; Automated or controlled acceptance test
- **Source report(s):** [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md)
- **Source observation(s):**
1. UI-41-05 emulator sampler retains stale point
- **Acceptance evidence:** Add and execute a deterministic regression/acceptance test tied to the exact frontend SHA and required backend fixture.
- **Existing test-path disposition (pinned baseline):** `driverLocationLog.test.ts`; `driverRouteEmulator.test.ts` — Diagnostic and route model tests exist; Map browser sampler jump threshold, hidden-tab and acquisition-failure branches are not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-093; it does not close sibling FRPs in FE-T019 or any separate backend/deployment gate.

## FE-T022 — FRP-044 HTTP-200 business-error handling; FRP-074 shared response classifier; FRP-075 direct mutation paths bypassing Gateway

### FE-CH-024 — FRP-044: Waiting-time mutation can treat HTTP-200 business-error response as success

- **Parent:** FE-T022
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 API semantics track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / API or service boundary — Send a frontend API mutation/read and interpret its response
- **Dependency / evidence owner:** Product owner decision
- **Source report(s):** [16 passenger mutations](./16-passenger-mutations-and-test-coverage.md), [35 API success semantics](./35-http-200-business-errors-and-api-success-semantics.md)
- **Source observation(s):**
1. PASS-16-03 waiting mutation misses HTTP-200 business error; related endpoint validator mismatch
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/backendError.test.js`; `taxi/src/platform/adapters/__tests__/LegacyBackendGateway.test.js` — Generic HTTP-200 business-error normalization is covered; waiting-time mutation request/response and UI rollback are not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-044; it does not close sibling FRPs in FE-T022 or any separate backend/deployment gate.

### FE-CH-025 — FRP-074: API/Gateway/Redux response-success classifiers disagree or defer business-error detection to callers

- **Parent:** FE-T022
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / API or service boundary — Send a frontend API mutation/read and interpret its response
- **Dependency / evidence owner:** Product owner decision
- **Source report(s):** [35 API success](./35-http-200-business-errors-and-api-success-semantics.md)
- **Source observation(s):**
1. API-35-01, API-35-02, API-35-04 response classifier disagreement and caller-dependent business-error detection
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/backendError.test.js`; `taxi/src/platform/adapters/__tests__/LegacyBackendGateway.test.js`; `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js` — Generic classifier and selected Gateway failure paths are covered; equivalence across all API/Gateway/Redux classifiers is not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-074; it does not close sibling FRPs in FE-T022 or any separate backend/deployment gate.

### FE-CH-026 — FRP-075: Direct API mutation paths bypass the common Gateway and have separate response handling

- **Parent:** FE-T022
- **Problem type:** Architecture / integration boundary
- **Original priority:** P1/P2 architecture track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / API or service boundary — Send a frontend API mutation/read and interpret its response
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [36 direct mutations](./36-direct-api-mutation-paths-bypassing-gateway.md)
- **Source observation(s):**
1. API-36-01…03 direct mutation paths bypass Gateway
- **Acceptance evidence:** Define the accepted boundary and operation contract; add contract tests for every supported caller/path.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js` — Gateway and driver command boundaries are covered; direct car/user/voting mutation bypasses and their response semantics are not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-075; it does not close sibling FRPs in FE-T022 or any separate backend/deployment gate.

## FE-T023 — FRP-045 history requirement; FRP-047 action dispatch contract; FRP-048 Passenger/Driver transport boundary; FRP-049 Chat realtime boundary; FRP-050 SOS incident semantics

### FE-CH-027 — FRP-045: Passenger archive/history UI consumer is not present in the reviewed surface

- **Parent:** FE-T023
- **Problem type:** Evidence / acceptance gate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Product owner decision
- **Source report(s):** [20 history/rating](./20-passenger-history-and-rating-submission.md)
- **Source observation(s):**
1. Passenger archive/history UI consumer not found in reviewed surface
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js`; `taxi/src/platform/platform-interface/__tests__/DriverPresentation.test.js` — Driver history projection only; no Passenger archive/history UI consumer or test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-045; it does not close sibling FRPs in FE-T023 or any separate backend/deployment gate.

### FE-CH-028 — FRP-047: Passenger Action Contract advertises actions beyond the implemented Gateway handlers; UI metadata is not proof of command dispatch

- **Parent:** FE-T023
- **Problem type:** Evidence / acceptance gate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger — Acquire, publish, refresh or consume driver location
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Product owner decision
- **Source report(s):** [12 passenger action contract](./12-passenger-action-contract-and-callpaths.md), [13 passenger surface](./13-passenger-surface-actions-and-feature-flags.md), [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md)
- **Source observation(s):**
1. API-12-01, API-13-01/02, API-14-03 action metadata vs handlers/actual subsystem paths
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/map-channel/__tests__/AppInteractionContract.test.js`; `taxi/src/platform/map-channel/__tests__/MapChannel.test.js`; `taxi/src/platform/platform-interface/__tests__/PlatformInterfaceRuntime.test.js`; `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js` — Generic action dispatch and selected Gateway actions are covered; all advertised Passenger actions versus implemented handlers are not exhaustively contract-tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-047; it does not close sibling FRPs in FE-T023 or any separate backend/deployment gate.

### FE-CH-029 — FRP-048: Passenger lifecycle mutations remain on Legacy API while Driver FSM lifecycle is partial

- **Parent:** FE-T023
- **Problem type:** Architecture / integration boundary
- **Original priority:** P1/P2 architecture track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Driver — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Product owner decision
- **Source report(s):** [07 Platform Interface](./07-platform-interface-fsm-legacy.md), [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md)
- **Source observation(s):**
1. PI-01, PI-05, LIFE-34-03 Passenger mutations remain Legacy-only
- **Acceptance evidence:** Define the accepted boundary and operation contract; add contract tests for every supported caller/path.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/FsmTaxiCommandTransport.test.js`; `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js`; `taxi/e2e/passenger-driver-flow.spec.ts`, `taxi/e2e/standard-order.spec.ts`, `taxi/e2e/voting-order.spec.ts`, `taxi/e2e/offer-order.spec.ts` — Selected Legacy/FSM transport paths and mode journeys are covered; complete deployed per-operation transport parity is not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-048; it does not close sibling FRPs in FE-T023 or any separate backend/deployment gate.

### FE-CH-030 — FRP-049: Chat uses a separate Legacy realtime subsystem outside the Passenger action path

- **Parent:** FE-T023
- **Problem type:** Product / API contract decision
- **Original priority:** Not individually normalized
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger — Open or exchange messages in order chat
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Browser/device/provider runtime
- **Source report(s):** [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md)
- **Source observation(s):**
1. CHAT-14-01 separate Legacy realtime path
- **Acceptance evidence:** Record an approved, versioned product/API decision, then add a test that asserts the accepted behavior.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/platform-interface/__tests__/ReconnectingWebSocketClient.test.js`; `taxi/src/platform/adapters/__tests__/PassengerChannelBoundary.test.js` — Generic WebSocket reconnect and channel boundary only; no Chat gateway/auth/message/readback lifecycle test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-049; it does not close sibling FRPs in FE-T023 or any separate backend/deployment gate.

### FE-CH-031 — FRP-050: SOS action maps to cancellation with a reason rather than a distinct incident dispatch

- **Parent:** FE-T023
- **Problem type:** Evidence / acceptance gate
- **Original priority:** High product-semantic concern; no P-level reassigned here
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger and Driver / API or service boundary — Acquire, publish, refresh or consume driver location
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Browser/device/provider runtime; Product owner decision
- **Source report(s):** [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md)
- **Source observation(s):**
1. SOS-14-01 SOS maps to cancel-with-reason
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/__tests__/passengerSos.test.js`; `taxi/e2e/passenger-sos.spec.ts` — Direct SOS helper and Passenger UI/backend journey coverage; distinct incident dispatch semantics remain a product/backend decision
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-050; it does not close sibling FRPs in FE-T023 or any separate backend/deployment gate.

## FE-T025 — FRP-007 ORS key; FRP-051 localStorage tokens; FRP-052 shared FSM bearer token; FRP-053 WebSocket query token; FRP-054 authentication logging

### FE-CH-032 — FRP-007: OpenRouteService credential is embedded in browser source

- **Parent:** FE-T025
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 per source and deployment reachability
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Use the feature represented by the title; exact user action and component are in the cited source observation
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Browser/device/provider runtime
- **Source report(s):** [02 API register](./02-api-register.md), [08 runtime](./08-runtime-build-integrations.md), [26 security](./26-frontend-security-auth-and-secrets.md)
- **Source observation(s):**
1. API-07, EXT-01, AUTH-26-07 hard-coded OpenRouteService key
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/LegacyRouteProvider.test.js` — Route provider/fallback only; no test for browser-exposed ORS credential or its scope
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-007; it does not close sibling FRPs in FE-T025 or any separate backend/deployment gate.

### FE-CH-033 — FRP-051: API tokens are persisted in localStorage

- **Parent:** FE-T025
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / API or service boundary — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [26 security](./26-frontend-security-auth-and-secrets.md)
- **Source observation(s):**
1. AUTH-26-01 token persistence in localStorage
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No dedicated token persistence, logout revocation or cross-account storage test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-051; it does not close sibling FRPs in FE-T025 or any separate backend/deployment gate.

### FE-CH-034 — FRP-052: Shared FSM bearer token is injected into browser bundle through public build configuration

- **Parent:** FE-T025
- **Problem type:** Security / privacy control
- **Original priority:** P0 pilot gate
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and Driver / API or service boundary — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Tenant/deployment/build evidence; Browser/device/provider runtime; Product owner decision
- **Source report(s):** [08 runtime](./08-runtime-build-integrations.md), [26 security](./26-frontend-security-auth-and-secrets.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. BUILD-01, AUTH-26-02, PUB-30-13 shared FSM token browser exposure
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/FsmTaxiCommandTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmOrderSnapshotTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js` — Transport request/config tests exist; public build-time token injection, privilege scope and deployed secret handling are not tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-052; it does not close sibling FRPs in FE-T025 or any separate backend/deployment gate.

### FE-CH-035 — FRP-053: WebSocket token may be transmitted in URL query string

- **Parent:** FE-T025
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Browser/device/provider runtime
- **Source report(s):** [26 security](./26-frontend-security-auth-and-secrets.md)
- **Source observation(s):**
1. AUTH-26-03 WebSocket token in query string
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/FsmOrderSnapshotTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js`; `taxi/src/platform/platform-interface/__tests__/ReconnectingWebSocketClient.test.js` — WebSocket URL and reconnect mechanics are exercised; query-token exposure/redaction and server log handling are not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-053; it does not close sibling FRPs in FE-T025 or any separate backend/deployment gate.

### FE-CH-036 — FRP-054: Google login logs the full authentication input object

- **Parent:** FE-T025
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [26 security](./26-frontend-security-auth-and-secrets.md)
- **Source observation(s):**
1. AUTH-26-04 full Google login input logging
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No test asserts auth input/token redaction in Google login logging
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-054; it does not close sibling FRPs in FE-T025 or any separate backend/deployment gate.

## FE-T027 — FRP-056 HTML injection sink; FRP-057 remote executable tenant JavaScript; FRP-059 external support navigation

### FE-CH-037 — FRP-056: JSON form checkbox label is rendered through an HTML injection sink

- **Parent:** FE-T027
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [26 security](./26-frontend-security-auth-and-secrets.md), [45 runtime config](./45-runtime-config-and-dynamic-html-trust-boundaries.md)
- **Source observation(s):**
1. AUTH-26-06, CFG-45-02 checkbox HTML sink
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No JSONForm HTML sink or hostile label test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-056; it does not close sibling FRPs in FE-T027 or any separate backend/deployment gate.

### FE-CH-038 — FRP-057: Runtime tenant selector loads remote executable JavaScript without a strict allowlist

- **Parent:** FE-T027
- **Problem type:** Security / privacy control
- **Original priority:** P1
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Operator / deployment or platform maintainer — Use the feature represented by the title; exact user action and component are in the cited source observation
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [08 runtime](./08-runtime-build-integrations.md), [45 runtime config](./45-runtime-config-and-dynamic-html-trust-boundaries.md)
- **Source observation(s):**
1. EXT-07, CFG-45-01 executable remote tenant JS
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No remote tenant JavaScript selector/allowlist test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-057; it does not close sibling FRPs in FE-T027 or any separate backend/deployment gate.

### FE-CH-039 — FRP-059: Tenant-configured support destination is passed to window.open without scheme validation/opener isolation

- **Parent:** FE-T027
- **Problem type:** Security / privacy control
- **Original priority:** P2
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Operator / deployment or platform maintainer — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [46 support navigation](./46-tenant-configured-support-navigation.md)
- **Source observation(s):**
1. NAV-46-01 window.open tenant URL without scheme/opener controls
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No support destination scheme allowlist or opener-isolation test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-059; it does not close sibling FRPs in FE-T027 or any separate backend/deployment gate.

## FE-T029 — FRP-060 OAuth auth_hash double decoding; FRP-061 referral prefill double decoding; FRP-062 diagnostic export query redaction

### FE-CH-040 — FRP-060: OAuth auth_hash is decoded twice and malformed input can fail root-saga startup

- **Parent:** FE-T029
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [47 URL/Saga](./47-url-query-double-decoding-and-saga-failure.md)
- **Source observation(s):**
1. URL-47-01 auth_hash double decode/root Saga failure
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — No malformed `auth_hash` / root-Saga resilience test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-060; it does not close sibling FRPs in FE-T029 or any separate backend/deployment gate.

### FE-CH-041 — FRP-061: Referral prefill parameters are decoded twice and malformed input can throw in component effects

- **Parent:** FE-T029
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** Not individually normalized
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [47 URL/Saga](./47-url-query-double-decoding-and-saga-failure.md)
- **Source observation(s):**
1. URL-47-02 referral prefill double decode
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — No malformed referral-prefill decoding test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-061; it does not close sibling FRPs in FE-T029 or any separate backend/deployment gate.

### FE-CH-042 — FRP-062: Diagnostic export can retain raw URL query credentials

- **Parent:** FE-T029
- **Problem type:** Security / privacy control
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Parse navigation/auth parameters or open external destination
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [49 diagnostic export](./49-url-query-inputs-diagnostic-export-and-navigation.md)
- **Source observation(s):**
1. URL-49-01 raw URL query included in debug export
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/logBundle.test.ts`; `legacyLogReasons.test.ts` — Diagnostic bundle/legacy-field manifests are covered; URL query credential redaction is not
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-062; it does not close sibling FRPs in FE-T029 or any separate backend/deployment gate.

## FE-T030 — FRP-095…098 registration multi-file upload; FRP-099 object URL lifecycle; FRP-100 Sandbox JSON import; FRP-128 avatar upload

### FE-CH-043 — FRP-095: Registration upload MIME validation checks only the first selected file

- **Parent:** FE-T030
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source-confirmed frontend mechanism; backend boundary unverified
- **Affected role/operation:** Driver registration — Select and submit multiple identity/document files
- **Dependency / evidence owner:** Backend/API contract or runtime readback
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-01 registration multi-file MIME validation
- **Acceptance evidence:** Verify every file is rejected/accepted by content, not browser MIME; add multi-file spoofed-MIME and malformed-file tests.
- **Existing test-path disposition (pinned baseline):** None identified — No registration multi-file MIME validation test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-095; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

### FE-CH-044 — FRP-096: Upload flow has no explicit frontend file size/count limit

- **Parent:** FE-T030
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Backend/API contract or runtime readback
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-02 missing explicit size/count limits
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No upload size/count boundary test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-096; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

### FE-CH-045 — FRP-097: Upload request marks file private flag as 0

- **Parent:** FE-T030
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 privacy track
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Backend/API contract or runtime readback
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-03 private:0 upload flag
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No upload privacy-flag or server ACL contract test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-097; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

### FE-CH-046 — FRP-098: Upload response is not normalized/validated in API wrapper

- **Parent:** FE-T030
- **Problem type:** Security / privacy control
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and Driver / API or service boundary — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-04 upload response normalization
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No upload response schema/missing-ID test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-098; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

### FE-CH-047 — FRP-099: Object URLs are not revoked in reviewed image-loading paths

- **Parent:** FE-T030
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-06 object URL revocation
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — No object-URL create/revoke lifecycle test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-099; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

### FE-CH-048 — FRP-100: Sandbox JSON import lacks visible size/schema/depth validation

- **Parent:** FE-T030
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-07 Sandbox import bounds/schema/depth
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — No Sandbox JSON import size/schema/depth test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-100; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

### FE-CH-049 — FRP-128: Avatar upload accepts an arbitrary selected file at the UI boundary

- **Parent:** FE-T030
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2 security track
- **Evidence grade:** Source-confirmed frontend mechanism; backend boundary unverified
- **Affected role/operation:** Profile owner — Select and upload an avatar image
- **Dependency / evidence owner:** Backend/API contract or runtime readback
- **Source report(s):** [27 uploads](./27-file-upload-and-user-content-security.md)
- **Source observation(s):**
1. FILE-27-05 avatar file-type/size validation boundary
- **Acceptance evidence:** Test disallowed MIME, spoofed MIME, oversized and malformed files; verify server decode/re-encode and controlled storage.
- **Existing test-path disposition (pinned baseline):** None identified — No avatar file type/size/dimension test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-128; it does not close sibling FRPs in FE-T030 or any separate backend/deployment gate.

## FE-T031 — FRP-063 public emulator query override; FRP-111/112 credential and UI exposure; FRP-136…138 backend mutation, Check and Stop/offline cleanup

### FE-CH-050 — FRP-063: Public query flag persistently disables strict Driver emulator-only empty-order gate

- **Parent:** FE-T031
- **Problem type:** Security / privacy control
- **Original priority:** P1 if production-reachable; otherwise P2
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Test operator / Driver emulator — Run or stop test/emulator controls
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Tenant/deployment/build evidence; Product owner decision; Automated or controlled acceptance test
- **Source report(s):** [48 emulator gate](./48-driver-emulator-url-gate-override.md)
- **Source observation(s):**
1. EMU-48-01 public query flag disables strict emulator gate
- **Acceptance evidence:** Demonstrate the unsafe path is removed or constrained; run hostile-input/negative tests and inspect emitted bundle/runtime behavior where relevant.
- **Existing test-path disposition (pinned baseline):** None identified — No public emulator query-flag/empty-order-gate test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-063; it does not close sibling FRPs in FE-T031 or any separate backend/deployment gate.

### FE-CH-051 — FRP-111: Tracked emulator configuration and browser emulator source contain account credentials

- **Parent:** FE-T031
- **Problem type:** Evidence / acceptance gate
- **Original priority:** P0 pilot gate
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Test operator / Driver emulator — Authenticate, restore session or switch account
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-01/02 tracked/browser emulator credentials
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** None identified — No emulator credential exposure/config validation test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-111; it does not close sibling FRPs in FE-T031 or any separate backend/deployment gate.

### FE-CH-052 — FRP-112: Emulator controls are exposed through application page composition

- **Parent:** FE-T031
- **Problem type:** External / deployment / governance
- **Original priority:** P0 production-gating dependency
- **Evidence grade:** Source-confirmed composition; deployment boundary pending
- **Affected role/operation:** Operator / application page composition — Access emulator controls
- **Dependency / evidence owner:** Tenant/deployment/build evidence; controlled production-build inspection
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-03 emulator controls exposed through application page composition
- **Acceptance evidence:** Demonstrate emulator panel and modules are excluded from production or server authorization blocks all emulator operations.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/platform-interface/__tests__/compositionRoot.test.js` (adjacent application composition only) — No test that emulator controls are absent from production composition
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-112; it does not close sibling FRPs in FE-T031 or any separate backend/deployment gate.

### FE-CH-053 — FRP-136: Driver and client emulator code can perform real backend mutations

- **Parent:** FE-T031
- **Problem type:** External / deployment / governance
- **Original priority:** P0 production-gating dependency
- **Evidence grade:** Source-confirmed mutation paths; deployment boundary pending
- **Affected role/operation:** Operator / emulator — Execute driver/client emulator operations against backend
- **Dependency / evidence owner:** Backend/API contract or runtime readback; Tenant/deployment/build evidence
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-04 emulator operations mutate backend state
- **Acceptance evidence:** Prove emulator operations cannot mutate production and are server-authorized in isolated environments.
- **Existing test-path disposition (pinned baseline):** `taxi/src/tools/driverRouteEmulator.test.ts` (local route engine only) — No test that emulator API mutations are blocked from production backend
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-136; it does not close sibling FRPs in FE-T031 or any separate backend/deployment gate.

### FE-CH-054 — FRP-137: Emulator Check action is not reliably read-only

- **Parent:** FE-T031
- **Problem type:** External / deployment / governance
- **Original priority:** P0/P1 production-gating dependency
- **Evidence grade:** Source-confirmed mutating path
- **Affected role/operation:** Operator / emulator — Invoke Check/Проверить
- **Dependency / evidence owner:** Automated or controlled acceptance test; backend readback
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-05 Check action may mutate backend state
- **Acceptance evidence:** Assert Check performs only read/status operations and produces no backend mutations.
- **Existing test-path disposition (pinned baseline):** `driverRouteEmulator.test.ts` (local route engine only) — No test asserting Check performs no backend mutation
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-137; it does not close sibling FRPs in FE-T031 or any separate backend/deployment gate.

### FE-CH-055 — FRP-138: Stopping the browser emulator does not guarantee controlled backend drivers are offline

- **Parent:** FE-T031
- **Problem type:** External / deployment / governance
- **Original priority:** P0/P1 production-gating dependency
- **Evidence grade:** Source-confirmed local stop path; backend readback absent
- **Affected role/operation:** Operator / emulator — Stop browser driver emulator
- **Dependency / evidence owner:** Backend/API contract or runtime readback; controlled acceptance test
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-06 Stop does not guarantee backend drivers offline
- **Acceptance evidence:** Stop emulator, then read back every controlled driver as offline; test crash/network-loss lease expiry.
- **Existing test-path disposition (pinned baseline):** `driverRouteEmulator.test.ts` (local route engine only) — No backend offline readback/lease-expiry test for Stop or crash cleanup
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-138; it does not close sibling FRPs in FE-T031 or any separate backend/deployment gate.

## FE-T032 — FRP-102 dependency advisory CI gate; FRP-113 retained trace privacy; FRP-114 public-directory reports/config; FRP-125 environment ignore/history scan

### FE-CH-056 — FRP-102: E2E workflow has no explicit automated dependency-advisory gate

- **Parent:** FE-T032
- **Problem type:** External / deployment / governance
- **Original priority:** P1/P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Install, audit or govern frontend dependencies
- **Dependency / evidence owner:** Automated or controlled acceptance test
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-01 missing automated advisory gate
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No dependency-advisory gate test or workflow policy assertion identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-102; it does not close sibling FRPs in FE-T032 or any separate backend/deployment gate.

### FE-CH-057 — FRP-113: CI failure traces are retained as workflow artifacts and may contain session tokens

- **Parent:** FE-T032
- **Problem type:** Security / privacy control
- **Original priority:** P1/P2
- **Evidence grade:** Source-confirmed retention path; sensitive-content presence conditional
- **Affected role/operation:** CI maintainer — Capture, retain and download failed Playwright artifacts
- **Dependency / evidence owner:** CI artifact inventory and access policy; sanitized trace inspection
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md), [09 pilot gates](./09-test-execution-and-pilot-gates.md)
- **Source observation(s):**
1. PUB-30-07, PILOT-GATE-04 CI traces/artifacts retention and secret review
- **Acceptance evidence:** Inspect retained artifacts, prove sanitization, verify access and retention controls, and revoke any exposed credentials.
- **Existing test-path disposition (pinned baseline):** None identified — No trace redaction/retention/access-control test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-113; it does not close sibling FRPs in FE-T032 or any separate backend/deployment gate.

### FE-CH-058 — FRP-114: Internal reports and development/configuration files are present under the public directory

- **Parent:** FE-T032
- **Problem type:** External / deployment / governance
- **Original priority:** P1/P2
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Operator / deployment or platform maintainer — Use the feature represented by the title; exact user action and component are in the cited source observation
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-08 internal reports/configuration in public directory
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No public artifact allowlist or generated-directory exclusion test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-114; it does not close sibling FRPs in FE-T032 or any separate backend/deployment gate.

### FE-CH-059 — FRP-125: Frontend `.gitignore` does not explicitly exclude environment files

- **Parent:** FE-T032
- **Problem type:** External / deployment / governance
- **Original priority:** P1/P2 preventive control
- **Evidence grade:** Source-confirmed mechanism; runtime or boundary confirmation pending
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Use the feature represented by the title; exact user action and component are in the cited source observation
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Product owner decision
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-17 environment files not explicitly ignored
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No gitignore/environment-file guard test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-125; it does not close sibling FRPs in FE-T032 or any separate backend/deployment gate.

## FE-T033 — FRP-121…124 supply-chain provenance/manifest/install-script/license governance; FRP-129…135 dependency advisory remediation

### FE-CH-060 — FRP-121: Vendored local package provenance and maintenance ownership are not established

- **Parent:** FE-T033
- **Problem type:** External / deployment / governance
- **Original priority:** P2 technical-debt candidate
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Operator / deployment or platform maintainer — Install, audit or govern frontend dependencies
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-08 vendored package provenance/ownership
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No local fork provenance/maintenance ownership check identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-121; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-061 — FRP-122: Alternate `package_fixed.json` creates a second manifest-like dependency definition

- **Parent:** FE-T033
- **Problem type:** External / deployment / governance
- **Original priority:** P2 technical-debt candidate
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-09 alternate `package_fixed.json` manifest
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No duplicate manifest drift check identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-122; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-062 — FRP-123: Dependency install scripts are present without a documented allowlist/review policy

- **Parent:** FE-T033
- **Problem type:** External / deployment / governance
- **Original priority:** P2 hardening candidate
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Submit or edit a form; validate or upload its fields
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-10 install scripts in dependency tree
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No install-script allowlist/policy test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-123; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-063 — FRP-124: License metadata is incomplete for many lockfile entries

- **Parent:** FE-T033
- **Problem type:** External / deployment / governance
- **Original priority:** P2 technical-debt candidate
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Execute an order lifecycle transition and handle its result
- **Dependency / evidence owner:** Frontend source and regression test
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-11 incomplete license metadata
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** None identified — No license metadata completeness/governance test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-124; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-064 — FRP-129: webpack-dev-server 5.2.0 matches published affected advisory ranges

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; reachability conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Developer / CI — Run webpack development server
- **Dependency / evidence owner:** Dependency tree and controlled dev-server test
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-02 webpack-dev-server 5.2.0 advisory match
- **Acceptance evidence:** Upgrade to patched version; verify host/bind settings and run toolchain regression tests.
- **Existing test-path disposition (pinned baseline):** None identified — No regression/advisory test for webpack-dev-server resolved version or reachability
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-129; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-065 — FRP-130: PostCSS 8.5.2 matches published affected advisory ranges

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; input path conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Developer / CI — Execute PostCSS build processing
- **Dependency / evidence owner:** Dependency tree and build regression tests
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-03 PostCSS 8.5.2 advisory match
- **Acceptance evidence:** Upgrade/patch resolved version and verify consuming plugins/build paths.
- **Existing test-path disposition (pinned baseline):** None identified — No PostCSS advisory regression/reachability test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-130; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-066 — FRP-131: minimatch 3.0.4 matches published ReDoS advisory ranges

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; pattern reachability conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Developer / CI — Evaluate minimatch patterns
- **Dependency / evidence owner:** Dependency tree and pattern-consumer review
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-04 minimatch 3.0.4 advisory match
- **Acceptance evidence:** Upgrade/patch resolved copy and test actual pattern consumers.
- **Existing test-path disposition (pinned baseline):** None identified — No minimatch advisory/input-reachability regression test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-131; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-067 — FRP-132: Nested loader-utils 1.2.3 matches published prototype-pollution advisory range

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; function reachability conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Developer / CI — Execute nested loader-utils query parsing
- **Dependency / evidence owner:** Local fork dependency tree and consumer review
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-05 nested loader-utils 1.2.3 advisory match
- **Acceptance evidence:** Patch all resolved copies and test consumers of `parseQuery`.
- **Existing test-path disposition (pinned baseline):** None identified — No nested loader-utils vulnerable-function reachability test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-132; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-068 — FRP-133: Nested cross-spawn 7.0.1 matches published affected advisory range

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; argument reachability conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Developer / CI — Spawn subprocesses through nested cross-spawn
- **Dependency / evidence owner:** Local fork dependency tree and process-call review
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-06 nested cross-spawn 7.0.1 advisory match
- **Acceptance evidence:** Upgrade nested copy and regression-test process invocation behavior.
- **Existing test-path disposition (pinned baseline):** None identified — No nested cross-spawn process-argument regression test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-133; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-069 — FRP-134: Axios 0.21.4 matches published affected advisory ranges

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; attacker-controlled absolute URL path conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Frontend API/build consumers — Resolve Axios request URLs
- **Dependency / evidence owner:** Dependency tree and API call-site review
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-07 Axios 0.21.4 advisory match
- **Acceptance evidence:** Upgrade Axios and test baseURL, absolute URL and authorization-header behavior.
- **Existing test-path disposition (pinned baseline):** None identified — No Axios absolute-URL/credential-forwarding regression test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-134; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

### FE-CH-070 — FRP-135: micromatch 3.1.10 matches published ReDoS advisory range

- **Parent:** FE-T033
- **Problem type:** External / dependency vulnerability
- **Original priority:** P1/P2; pattern reachability conditional
- **Evidence grade:** Version/advisory match confirmed; exploitability unverified
- **Affected role/operation:** Developer / CI — Evaluate micromatch patterns
- **Dependency / evidence owner:** Dependency tree and pattern-consumer review
- **Source report(s):** [28 supply chain](./28-dependencies-and-supply-chain.md)
- **Source observation(s):**
1. SUPPLY-28-12 micromatch 3.1.10 advisory match
- **Acceptance evidence:** Upgrade/patch resolved copy and test actual pattern consumers.
- **Existing test-path disposition (pinned baseline):** None identified — No micromatch pattern/input-reachability regression test
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-135; it does not close sibling FRPs in FE-T033 or any separate backend/deployment gate.

## FE-T034 — FRP-104/107 build output configuration; FRP-105/106/110 effective host/CDN policy; FRP-108 service-worker behavior; FRP-109 browser API monkey-patching

### FE-CH-071 — FRP-104: Production JavaScript minification is explicitly disabled

- **Parent:** FE-T034
- **Problem type:** External / deployment / governance
- **Original priority:** P2 hardening candidate
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime; Product owner decision
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-01 minification disabled
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; minification configuration assertion and emitted-bundle policy check are absent
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-104; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

### FE-CH-072 — FRP-105: Global CORS origin value contains a trailing slash

- **Parent:** FE-T034
- **Problem type:** External / deployment / governance
- **Original priority:** P1/P2 conditional
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-02 CORS origin trailing slash
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; CORS origin normalization/effective host policy is not tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-105; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

### FE-CH-073 — FRP-106: Security response headers are not declared in repository Vercel config

- **Parent:** FE-T034
- **Problem type:** External / deployment / governance
- **Original priority:** P1/P2
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-03 response headers absent from repository config
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; deployed security response headers are not tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-106; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

### FE-CH-074 — FRP-107: Duplicate Vercel configuration is copied into public build output

- **Parent:** FE-T034
- **Problem type:** External / deployment / governance
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-04 duplicate Vercel config in public output
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; public build artifact allowlist/config-copy assertion is absent
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-107; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

### FE-CH-075 — FRP-108: Service-worker cleanup behavior is aggressively unregistering/clearing

- **Parent:** FE-T034
- **Problem type:** Product / API contract decision
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime; Product owner decision
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-05 service-worker cleanup
- **Acceptance evidence:** Record an approved, versioned product/API decision, then add a test that asserts the accepted behavior.
- **Existing test-path disposition (pinned baseline):** None identified — No service-worker unregister/cache-clear policy test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-108; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

### FE-CH-076 — FRP-109: Analytics guard globally monkey-patches browser network and DOM primitives

- **Parent:** FE-T034
- **Problem type:** Test / verification gap
- **Original priority:** P1/P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Use the feature represented by the title; exact user action and component are in the cited source observation
- **Dependency / evidence owner:** Tenant/deployment/build evidence; Browser/device/provider runtime; Automated or controlled acceptance test
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-06 analytics monkey-patching
- **Acceptance evidence:** Add and execute a deterministic regression/acceptance test tied to the exact frontend SHA and required backend fixture.
- **Existing test-path disposition (pinned baseline):** None identified — No analytics monkey-patch scope/restore test identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-109; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

### FE-CH-077 — FRP-110: Public cache policy requires review for sensitive paths

- **Parent:** FE-T034
- **Problem type:** Evidence / acceptance gate
- **Original priority:** P1/P2 conditional
- **Evidence grade:** Source observation / evidence incomplete
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [29 deployment](./29-production-deployment-and-browser-delivery.md)
- **Source observation(s):**
1. DEPLOY-29-07 cache policy sensitive paths
- **Acceptance evidence:** Obtain the named contract/runtime/test evidence; record pass/fail and exact versions. Do not infer absence from frontend source.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; sensitive-path cache policy is not tested
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-110; it does not close sibling FRPs in FE-T034 or any separate backend/deployment gate.

## FE-T035 — FRP-115 mock map data; FRP-116 Leaflet version alignment; FRP-117/126 release identity; FRP-127 deterministic build metadata; FRP-139 public asset allowlist; FRP-140 Node.js setup documentation

### FE-CH-078 — FRP-115: Public mock map data is included in the frontend artifact and used by the area-routing path

- **Parent:** FE-T035
- **Problem type:** External / deployment / governance
- **Original priority:** P2
- **Evidence grade:** Source observation / deployment evidence incomplete
- **Affected role/operation:** Operator / release maintainer — Build and serve the area-routing graph
- **Dependency / evidence owner:** Tenant/deployment/build evidence; runtime reference check
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-09 public mock map data used by route path
- **Acceptance evidence:** Establish approved production role for the mock JSON and verify emitted artifact policy; do not infer OSM XML is used.
- **Existing test-path disposition (pinned baseline):** `taxi/src/platform/adapters/__tests__/LegacyRouteProvider.test.js` (adjacent local-road-graph route behavior) — Route provider fallback is tested; public mock-data inclusion and actual area-routing data path are not asserted
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-115; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.

### FE-CH-079 — FRP-116: Leaflet package and CDN CSS versions are inconsistent

- **Parent:** FE-T035
- **Problem type:** Frontend behavior / implementation candidate
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Passenger and/or Driver; exact surface is specified by source observation — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [08 runtime](./08-runtime-build-integrations.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. EXT-05, PUB-30-12 Leaflet package/CDN version mismatch
- **Acceptance evidence:** Correct the observed frontend behavior; add a regression test covering success, failure and relevant boundary input.
- **Existing test-path disposition (pinned baseline):** None identified — No Leaflet package/CDN version consistency check identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-116; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.

### FE-CH-080 — FRP-117: Web app manifest retains the Create React App identity

- **Parent:** FE-T035
- **Problem type:** External / deployment / governance
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / deployment or platform maintainer — Build, publish or serve the frontend application
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-11 Create React App identity remains in web manifest
- **Acceptance evidence:** Verify the actual build/deployed artifact/configuration or governance inventory; attach evidence and rerun the relevant check.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; manifest identity assertion is absent
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-117; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.

### FE-CH-081 — FRP-126: Application name and version metadata disagree across release surfaces

- **Parent:** FE-T035
- **Problem type:** External / deployment / governance
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Operator / release maintainer — Align application identity and version metadata
- **Dependency / evidence owner:** Tenant/deployment/build evidence
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-15 application name/version metadata mismatch
- **Acceptance evidence:** Define one authoritative application name/version and assert generated metadata consistency in CI.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; app/version metadata consistency assertion is absent
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-126; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.

### FE-CH-082 — FRP-127: Build lifecycle hooks can mutate tracked version metadata more than once

- **Parent:** FE-T035
- **Problem type:** Frontend build / reproducibility
- **Original priority:** P2
- **Evidence grade:** Source-confirmed in pinned frontend source
- **Affected role/operation:** Developer / CI — Run build or start lifecycle
- **Dependency / evidence owner:** Frontend source and clean-tree build check
- **Source report(s):** [08 runtime](./08-runtime-build-integrations.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. BUILD-04 and PUB-30-16 tracked version metadata mutation during build lifecycle
2. PUB-30-16 build lifecycle mutates tracked version metadata
- **Acceptance evidence:** Build twice and prove tracked source remains unchanged while emitted metadata is deterministic and traceable.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; deterministic repeated-build/tracked-tree cleanliness assertion is absent
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-127; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.

### FE-CH-083 — FRP-139: Unused public custom UI assets are copied into the frontend artifact

- **Parent:** FE-T035
- **Problem type:** External / deployment / governance
- **Original priority:** P2
- **Evidence grade:** Source inventory confirmed; reference check incomplete
- **Affected role/operation:** Release maintainer — Build and publish public custom UI assets
- **Dependency / evidence owner:** Build artifact inventory; runtime/deployment reference check
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-10 unused public custom UI assets
- **Acceptance evidence:** Prove no runtime, deployment or external consumer references them before removal; assert artifact allowlist.
- **Existing test-path disposition (pinned baseline):** A2 pinned build evidence (not a dedicated test file) — Build succeeds; public asset allowlist/reference check is absent
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-139; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.

### FE-CH-084 — FRP-140: Developer documentation specifies a Node.js version incompatible with the package engine declaration

- **Parent:** FE-T035
- **Problem type:** Developer experience / toolchain documentation
- **Original priority:** P2
- **Evidence grade:** Source-confirmed documentation/package mismatch
- **Affected role/operation:** Developer — Set up local Node.js environment
- **Dependency / evidence owner:** Package manifest and maintained setup documentation
- **Source report(s):** [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md)
- **Source observation(s):**
1. PUB-30-15 Node.js documentation/package-engine mismatch
- **Acceptance evidence:** Align documentation to supported Node version and add a documentation/engine consistency check.
- **Existing test-path disposition (pinned baseline):** None identified — No package-engine/setup-documentation consistency check identified
**Implementation owner:** Not assigned. The audit sources do not establish an individual code owner; assign only after repository ownership review.
- **Execution boundary:** This child ticket closes only FRP-140; it does not close sibling FRPs in FE-T035 or any separate backend/deployment gate.



## 5. Execution guidance

- First assign actual code owners and dependency owners. Do not infer a code owner from the affected role.
- Resolve product/API decisions before coding the dependent behavior: notably document-type mapping, order reload recovery, Passenger history/action/Chat/SOS semantics, service-worker policy and tenant executable configuration.
- Treat FRP-052 as a separate P0 pilot gate; it is not diluted by the other security child tickets.
- Keep evidence-only tickets as evidence-only until the relevant backend, tenant, deployment or runtime source is available. Do not implement a frontend workaround and call the gate closed.
- For cross-layer items, attach backend/API version, tenant, environment, test fixture and authoritative readback to the child ticket.
- Do not claim pilot readiness from completion of these frontend tickets. The closure matrix and external gates remain authoritative.

## 6. Stage 57 outcome and limitations

- All 84 FRP IDs in the 17 split-required parent packages have one atomic child ticket each.
- The other 27 parent work packages remain as Stage 55 work packages with per-FRP acceptance checks; Stage 56 did not identify them as requiring a separate child ticket for each FRP.
- No individual implementation owners could be assigned from the audited sources.
- No implementation estimate is made.
- No source, test, build, CI or deployment action was performed.
- This is not a pilot go/no-go decision.

**Next stage (Stage 58):** perform an owner/dependency assignment pass against repository CODEOWNERS and the actual implementation team; verify that each child ticket points to the correct source locations in the pinned source baseline. Do not begin implementation until owners accept the boundaries and external contract gates are assigned.
