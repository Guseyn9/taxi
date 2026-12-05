# Stage 56 — validation of problem-to-task coverage and traceability

## 1. Scope and baseline

- Repository: `Guseyn9/taxi`
- Branch: `audit/frontend-inventory`
- Stage 55 mapping input: `55-frontend-problem-to-fix-task-mapping.md`
- Problem inputs: `FRONTEND-PROBLEM-REGISTER.md`, `FRONTEND-PROBLEM-ATTRIBUTES.md`, `FRONTEND-OBSERVATION-MAP.md`
- Application source baseline remains `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- This stage validates documentation coverage and task boundaries. It does not authorize implementation or change any original FRP priority.

## 2. Coverage audit

<badge color="success">138 / 138 active problems mapped</badge>

| Check | Result |
|---|---:|
| Attribute matrix rows | 140 |
| Active Problem IDs | 138 |
| Historical aliases | 2 (FRP-101, FRP-103) |
| Crosswalk source rows | 140 |
| Active IDs represented in crosswalk | 138 / 138 |
| Stage 55 task rows after Stage 56 additions | 44 |
| Active IDs assigned to a task | 138 |
| Active IDs assigned exactly once | 138 / 138 |
| Active IDs missing a task | 0 |
| Active IDs assigned to multiple tasks | 0 |

### Reconciliation notes

1. FRP-101 is a superseded composite alias for FRP-129…FRP-135. It has no independent remediation task; its seven child problems are represented in the crosswalk and task map.
2. FRP-103 is a superseded grouping alias for FRP-121…FRP-124. Its alias row remains in the crosswalk for traceability; the four child problems are mapped to FE-T033.
3. FRP-127 appears in two crosswalk rows: one references BUILD-04 together with PUB-30-16, and one references PUB-30-16 directly. These are two source observations for one normalized problem, not two remediation tasks.
4. The crosswalk contains one row per recorded source observation, not necessarily one row per FRP. Therefore 140 source rows must not be interpreted as 140 distinct active problems.
5. Stage 55 originally omitted FRP-003, FRP-025, FRP-029, FRP-064 and FRP-065 from the task table. Stage 56 adds FE-T040…FE-T044. This closes task coverage; it does not close the underlying findings.

## 3. Authoritative task traceability and priority inheritance

The table below is the Stage 56 traceability view of the Stage 55 work packages. The linked reports are the source-report locations recorded by the observation crosswalk. The complete observation wording and caveats remain in those reports and in `FRONTEND-OBSERVATION-MAP.md`.

**Priority inheritance rule:** a work package displays the highest explicit priority represented by its member FRP rows. Conditional qualifiers are preserved (for example, P0/P1 or P1/P2 conditional). “Not individually normalized”, “Deferred” and “High product-semantic concern; no P-level reassigned” are not converted into invented P-level priorities. The source priority on each FRP row remains authoritative; this summary does not modify it.

| Work package | Problem IDs | Inherited priority summary | Source reports |
|---|---|---|---|
| FE-T001 | FRP-001 | Unranked — no priority assigned | [02 API register](./02-api-register.md) |
| FE-T002 | FRP-008 | Unranked — no priority assigned | [02 API register](./02-api-register.md), [03 forms](./03-forms-and-validation.md), [06 state](./06-redux-saga-state-ownership.md) |
| FE-T003 | FRP-009, FRP-010, FRP-013 | Unranked — no priority assigned | [03 forms](./03-forms-and-validation.md) |
| FE-T004 | FRP-011 | Unranked — no priority assigned | [03 forms](./03-forms-and-validation.md) |
| FE-T005 | FRP-012 | Unranked — no priority assigned | [03 forms](./03-forms-and-validation.md) |
| FE-T006 | FRP-015, FRP-016, FRP-017 | Unranked — no priority assigned | [04 driver forms](./04-driver-forms-and-actions.md) |
| FE-T007 | FRP-018, FRP-019 | Unranked — no priority assigned | [04 driver forms](./04-driver-forms-and-actions.md) |
| FE-T036 | FRP-004 | Unranked — no priority assigned | [02 API register](./02-api-register.md) |
| FE-T037 | FRP-005 | Unranked — no priority assigned | [02 API register](./02-api-register.md) |
| FE-T008 | FRP-020, FRP-021, FRP-022 | Unranked — no priority assigned | [04 driver forms](./04-driver-forms-and-actions.md) |
| FE-T009 | FRP-023 | Unranked — no priority assigned | [04 driver forms](./04-driver-forms-and-actions.md) |
| FE-T010 | FRP-024, FRP-026, FRP-027, FRP-030, FRP-031, FRP-033, FRP-073, FRP-076 | P1/P2 conditional | [04 driver forms](./04-driver-forms-and-actions.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md), [05 page flows](./05-page-flows-and-action-gates.md), [07 Platform Interface](./07-platform-interface-fsm-legacy.md), [37 error propagation](./37-backend-error-propagation-to-ui.md), [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md) |
| FE-T011 | FRP-119 | P1 | [05 page flows](./05-page-flows-and-action-gates.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md) |
| FE-T012 | FRP-078, FRP-079, FRP-080, FRP-081, FRP-082 | P1/P2 conditional | [25 timeouts](./25-api-failures-timeouts-and-recovery.md) |
| FE-T013 | FRP-035, FRP-036, FRP-037, FRP-083, FRP-084 | P1/P2 conditional | [23 cross-role sync](./23-cross-role-order-state-synchronization.md), [38 polling](./38-order-polling-stale-data-and-recovery.md), [25 timeouts](./25-api-failures-timeouts-and-recovery.md) |
| FE-T014 | FRP-120 | P1/P0 conditional | [35 API success](./35-http-200-business-errors-and-api-success-semantics.md), [02 API register](./02-api-register.md) |
| FE-T038 | FRP-032, FRP-046 | P1/P2 conditional | [05 page flows](./05-page-flows-and-action-gates.md), [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md), [20 history/rating](./20-passenger-history-and-rating-submission.md) |
| FE-T039 | FRP-077 | Unranked — no priority assigned | [37 error propagation](./37-backend-error-propagation-to-ui.md) |
| FE-T015 | FRP-034, FRP-041, FRP-042 | P1/P2 conditional | [06 state](./06-redux-saga-state-ownership.md), [23 cross-role sync](./23-cross-role-order-state-synchronization.md), [38 polling](./38-order-polling-stale-data-and-recovery.md), [16 passenger mutations](./16-passenger-mutations-and-test-coverage.md), [17 candidate fallback](./17-passenger-choice-fallback-consistency.md) |
| FE-T016 | FRP-040, FRP-043 | P1/P2 conditional | [22 driver recovery](./22-driver-reload-auth-and-map-recovery.md), [17 candidate fallback](./17-passenger-choice-fallback-consistency.md), [18 local state](./18-passenger-order-local-state-lifecycle.md) |
| FE-T017 | FRP-014, FRP-038, FRP-039 | P1/P2 conditional | [03 forms](./03-forms-and-validation.md), [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md), [39 session](./39-session-restoration-and-account-isolation.md), [22 driver recovery](./22-driver-reload-auth-and-map-recovery.md), [19 passenger lifecycle](./19-passenger-order-lifecycle-end-to-end.md) |
| FE-T018 | FRP-085, FRP-086, FRP-087, FRP-088, FRP-089 | P2 | [40 car consistency](./40-driver-cars-and-capacity-consistency.md) |
| FE-T019 | FRP-090, FRP-091, FRP-092, FRP-093 | P1/P0 conditional | [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md), [42 location contract](./42-backend-location-contract-and-dispatch-dependency.md) |
| FE-T020 | FRP-067, FRP-068, FRP-069, FRP-070 | P1/P2 conditional | [33 pricing](./33-pricing-currency-and-fare-contract.md) |
| FE-T021 | FRP-066, FRP-071, FRP-072 | P0 | [33 pricing](./33-pricing-currency-and-fare-contract.md) |
| FE-T022 | FRP-044, FRP-074, FRP-075 | P1/P2 conditional | [16 passenger mutations](./16-passenger-mutations-and-test-coverage.md), [35 API success semantics](./35-http-200-business-errors-and-api-success-semantics.md), [35 API success](./35-http-200-business-errors-and-api-success-semantics.md), [36 direct mutations](./36-direct-api-mutation-paths-bypassing-gateway.md) |
| FE-T023 | FRP-045, FRP-047, FRP-048, FRP-049, FRP-050 | P1/P2 conditional | [20 history/rating](./20-passenger-history-and-rating-submission.md), [12 passenger action contract](./12-passenger-action-contract-and-callpaths.md), [13 passenger surface](./13-passenger-surface-actions-and-feature-flags.md), [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md), [07 Platform Interface](./07-platform-interface-fsm-legacy.md), [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md) |
| FE-T024 | FRP-002, FRP-006, FRP-094, FRP-118 | Deferred / evidence-gated | [02 API register](./02-api-register.md), [08 runtime](./08-runtime-build-integrations.md), [42 location contract](./42-backend-location-contract-and-dispatch-dependency.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) |
| FE-T025 | FRP-007, FRP-051, FRP-052, FRP-053, FRP-054 | P0 | [02 API register](./02-api-register.md), [08 runtime](./08-runtime-build-integrations.md), [26 security](./26-frontend-security-auth-and-secrets.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) |
| FE-T026 | FRP-028, FRP-055 | P0/P1 conditional | [05 page flows](./05-page-flows-and-action-gates.md), [26 security](./26-frontend-security-auth-and-secrets.md) |
| FE-T027 | FRP-056, FRP-057, FRP-059 | P1/P2 conditional | [26 security](./26-frontend-security-auth-and-secrets.md), [45 runtime config](./45-runtime-config-and-dynamic-html-trust-boundaries.md), [08 runtime](./08-runtime-build-integrations.md), [46 support navigation](./46-tenant-configured-support-navigation.md) |
| FE-T028 | FRP-058 | P1 | [44 formula eval](./44-order-pricing-formula-browser-code-execution.md) |
| FE-T029 | FRP-060, FRP-061, FRP-062 | P1 | [47 URL/Saga](./47-url-query-double-decoding-and-saga-failure.md), [49 diagnostic export](./49-url-query-inputs-diagnostic-export-and-navigation.md) |
| FE-T030 | FRP-095, FRP-096, FRP-097, FRP-098, FRP-099, FRP-100, FRP-128 | P1/P2 conditional | [27 uploads](./27-file-upload-and-user-content-security.md) |
| FE-T031 | FRP-063, FRP-111, FRP-112, FRP-136, FRP-137, FRP-138 | P0/P1 conditional | [48 emulator gate](./48-driver-emulator-url-gate-override.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) |
| FE-T032 | FRP-102, FRP-113, FRP-114, FRP-125 | P1/P2 conditional | [28 supply chain](./28-dependencies-and-supply-chain.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md), [09 pilot gates](./09-test-execution-and-pilot-gates.md) |
| FE-T033 | FRP-121, FRP-122, FRP-123, FRP-124, FRP-129, FRP-130, FRP-131, FRP-132, FRP-133, FRP-134, FRP-135 | P1/P2 conditional | [28 supply chain](./28-dependencies-and-supply-chain.md) |
| FE-T034 | FRP-104, FRP-105, FRP-106, FRP-107, FRP-108, FRP-109, FRP-110 | P1/P2 conditional | [29 deployment](./29-production-deployment-and-browser-delivery.md) |
| FE-T035 | FRP-115, FRP-116, FRP-117, FRP-126, FRP-127, FRP-139, FRP-140 | P2 | [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md), [08 runtime](./08-runtime-build-integrations.md) |
| FE-T040 | FRP-003 | P0 conditional — only where it intersects PIN authority | [02 API register](./02-api-register.md), [11 reachability](./11-api-reachability-and-fsm-branching.md) |
| FE-T041 | FRP-025 | Unranked — no priority assigned | [04 driver forms](./04-driver-forms-and-actions.md) |
| FE-T042 | FRP-029 | Unranked — no priority assigned | [05 page flows](./05-page-flows-and-action-gates.md) |
| FE-T043 | FRP-064 | P0 | [09 pilot gates](./09-test-execution-and-pilot-gates.md), [32 PIN/Offer](./32-boarding-code-and-offer-contracts.md) |
| FE-T044 | FRP-065 | P0 | [09 pilot gates](./09-test-execution-and-pilot-gates.md), [32 PIN/Offer](./32-boarding-code-and-offer-contracts.md), [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md) |

## 4. Task-boundary review

The Stage 55 task IDs are work packages. The following groups are too broad to be treated as single implementation tickets because their member findings have distinct source observations, correction mechanisms, owners or acceptance evidence. Keep the parent work-package ID for planning, but split the implementation work into separately testable child tickets before assigning developers.

| Work package | Required child boundaries | Why a single implementation ticket is unsafe |
|---|---|---|
| FE-T006 | FRP-015 registration requirement map; FRP-016 document-type selector mapping; FRP-017 pre-approval vehicle payload | The source register classifies these respectively as implementation, product/API decision and evidence gate. They need different decisions and acceptance evidence. |
| FE-T007 | FRP-018 multi-request profile-save consistency; FRP-019 upload-response validation | Partial multi-request persistence and missing upload ID/error handling are separate failure paths. |
| FE-T010 | FRP-024 local Finish precondition; FRP-026 optimistic cancellation; FRP-027 Map Finish failure; FRP-030 duplicated lifecycle handlers; FRP-031 cancellation-modal concurrency; FRP-033 rating-modal submission lifecycle; FRP-073 command/transition boundary; FRP-076 Start/along-the-way error handling | These span separate components and behaviors. A single pass/fail criterion could conceal an uncorrected surface. Preserve a shared lifecycle architecture parent, but require one child acceptance result per finding. |
| FE-T015 | FRP-034 detail/collection projection freshness; FRP-041 unconfirmed local candidate fallback; FRP-042 inconsistent selected-driver resolution | Projection freshness, assignment authority and cross-component resolution are different correctness properties. |
| FE-T017 | FRP-014 passenger phone account scoping; FRP-038 unconditional account-boundary reset; FRP-039 selected/pending order reload recovery | Data scoping, reset ordering and recovery policy require different tests and, for FRP-039, a product recovery decision. |
| FE-T019 | FRP-090 ordinary Driver location publisher/runtime; FRP-091 stale GPS fix; FRP-092 timestamp/accuracy freshness contract; FRP-093 emulator sampler | Native/deployed publisher evidence, production GPS freshness, API metadata and test-emulator behavior have different owners and environments. |
| FE-T022 | FRP-044 HTTP-200 business-error handling; FRP-074 shared response classifier; FRP-075 direct mutation paths bypassing Gateway | Endpoint-specific business semantics, common classification and mutation-boundary governance cannot share one acceptance test. |
| FE-T023 | FRP-045 history requirement; FRP-047 action dispatch contract; FRP-048 Passenger/Driver transport boundary; FRP-049 Chat realtime boundary; FRP-050 SOS incident semantics | These are separate product/API decisions. Keep one decision docket only if it records a separate decision owner, decision artifact and acceptance result for each ID. |
| FE-T025 | FRP-007 ORS key; FRP-051 localStorage tokens; FRP-052 shared FSM bearer token; FRP-053 WebSocket query token; FRP-054 authentication logging | All are credential/security issues, but they require different remediation paths. FRP-052 is a P0 pilot gate and must not be hidden inside a generic security-hardening ticket. |
| FE-T027 | FRP-056 HTML injection sink; FRP-057 remote executable tenant JavaScript; FRP-059 external support navigation | Different trust boundaries, configuration owners and hostile-input tests. |
| FE-T029 | FRP-060 OAuth auth_hash double decoding; FRP-061 referral prefill double decoding; FRP-062 diagnostic export query redaction | The first two are URL parsing/startup resilience; FRP-062 is privacy-safe diagnostic serialization and browser-history handling. |
| FE-T030 | FRP-095…098 registration multi-file upload; FRP-099 object URL lifecycle; FRP-100 Sandbox JSON import; FRP-128 avatar upload | Registration upload, browser resource cleanup, JSON import and avatar validation are separate input surfaces and acceptance suites. |
| FE-T031 | FRP-063 public emulator query override; FRP-111/112 credential and UI exposure; FRP-136…138 backend mutation, Check and Stop/offline cleanup | Build/authorization exclusion, URL test-mode gating and backend emulator lifecycle are separate gates. FRP-136…138 require backend readback. |
| FE-T032 | FRP-102 dependency advisory CI gate; FRP-113 retained trace privacy; FRP-114 public-directory reports/config; FRP-125 environment ignore/history scan | CI policy, retained artifacts and repository/public-output hygiene have different evidence sources. |
| FE-T033 | FRP-121…124 supply-chain provenance/manifest/install-script/license governance; FRP-129…135 dependency advisory remediation | Governance inventory and package upgrades are different workstreams. Advisory matches also have package-specific reachability and regression evidence. |
| FE-T034 | FRP-104/107 build output configuration; FRP-105/106/110 effective host/CDN policy; FRP-108 service-worker behavior; FRP-109 browser API monkey-patching | Repository config, deployed headers/cache, offline behavior and runtime instrumentation need distinct environments and acceptance checks. |
| FE-T035 | FRP-115 mock map data; FRP-116 Leaflet version alignment; FRP-117/126 release identity; FRP-127 deterministic build metadata; FRP-139 public asset allowlist; FRP-140 Node.js setup documentation | These are independent release/build/dependency/documentation mechanisms. A common release-maintainer parent is reasonable, but one implementation ticket is not. |

### Groups that can remain work packages with per-ID checks

- FE-T003: all three observations concern JSONForm schema/configuration and field-validation behavior; retain as one form-subsystem work package, but keep three explicit regression checks.
- FE-T008: offer-price validation, retry payload construction and local-vs-authoritative response state are one driver offer/voting workflow; retain as a parent with separate child checks.
- FE-T012 and FE-T013: FSM command recovery and polling/reconciliation each form coherent reliability work packages. Their individual status/timeout/retry acceptance checks must remain visible.
- FE-T018: all five observations concern Driver vehicle/profile state. Keep as a vehicle-state work package with per-operation checks.
- FE-T020: the four findings are pricing calculation/display defects in the same frontend pricing domain; retain as one package with four independent regression assertions.
- FE-T021: retain as a pricing authority/tenant acceptance gate, but require separate evidence for MAD configuration, settlement readback and quote expiry.
- FE-T024: retain as a routing/location integration evidence package; separate live-provider proof from backend location persistence/dispatch and stale-constant reachability.
- FE-T026: retain as an authorization-boundary package only if frontend route gating and server-side negative authorization tests are recorded separately.
- FE-T028: single-purpose formula execution boundary; no split required.
- FE-T036…FE-T044: single-purpose additions; no further split identified from the current source records.

## 5. Cross-layer evidence gates retained

The following must not be closed by frontend code changes alone:

- FRP-003 and FRP-064: frontend synthetic success removal is separate from backend PIN authority and negative validation evidence.
- FRP-025: frontend range validation is separate from server-side range enforcement.
- FRP-029: accepted multi-stop semantics require a product/backend decision.
- FRP-065: canonical order/offer mode requires a versioned API contract and live-tenant readback.
- FRP-028, FRP-052, FRP-055, FRP-063: frontend controls do not prove server authorization or production isolation.
- FRP-066, FRP-071, FRP-072: tenant currency and backend settlement/quote evidence remain required.
- FRP-090, FRP-092, FRP-094: shipped native GPS publisher and backend location persistence/freshness/dispatch evidence remain required.
- FRP-097, FRP-128: backend ACL and content-processing behavior remain unverified.
- FRP-105, FRP-106, FRP-110, FRP-112, FRP-115, FRP-136…138: deployed artifact/host or backend readback remains required.
- FRP-113: inspect retained artifact contents, access and retention; source workflow presence alone is insufficient.

## 6. Stage 56 outcome and limitations

- Coverage is complete at the FRP-to-work-package level: 138/138 active IDs, exactly one work-package assignment each.
- Source-report links and priority inheritance are now explicit in this report.
- The split review identifies parent work packages that must be decomposed into implementation child tickets before coding. No child-ticket IDs are created here because the repository evidence does not establish individual implementation owners or team boundaries.
- No original FRP priority, evidence grade or status was changed.
- No application source, tests, manifests, lockfiles, CI or deployment files were changed. No tests/build were run.
- This is not a pilot go/no-go decision.

**Stage 57 result:** see [57-frontend-atomic-child-tickets.md](./57-frontend-atomic-child-tickets.md). The 17 split-required parent packages are decomposed into 84 one-FRP child tickets. Original priority qualifiers, evidence grades, dependency/evidence owners and source observations are retained. Individual implementation owners remain unassigned because the reviewed sources do not establish code ownership.
