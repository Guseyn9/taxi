# Frontend Observation-to-Problem Crosswalk — v0.1

## Purpose

Maps source observations from the existing audit package to normalized candidate problems in [FRONTEND-PROBLEM-REGISTER.md](./FRONTEND-PROBLEM-REGISTER.md). Source reports remain authoritative for full evidence, caveats and exact code references.

Notation:
- Superseded composite IDs remain in the register as historical aliases; their source observations are mapped to the split IDs identified there.
- `FRP-nnn` = candidate independent problem.
- A report-level item without a stable finding ID is identified by its report number and section/subject.
- A finding mapped to more than one problem is intentionally split where its observations describe different mechanisms.
- An observation may be recorded as a test gap, architecture boundary or external dependency rather than a confirmed defect.

## Crosswalk

| Source report | Observation / source finding | Candidate problem |
|---|---|---|
| [02 API register](./02-api-register.md) | API-01 falsy FormData omission | FRP-001 |
| [02 API register](./02-api-register.md) | API-02 mock-backed area routing; API-08 mock graph fallback | FRP-002 |
| [02 API register](./02-api-register.md), [11 reachability](./11-api-reachability-and-fsm-branching.md) | API-03 synthetic Voting arrival / code-confirmation success path; boarding call-path clarification | FRP-003 |
| [02 API register](./02-api-register.md) | API-04 plain HTTP position notification | FRP-004 |
| [02 API register](./02-api-register.md) | API-06 trip type arguments do not constrain retrieval | FRP-005 |
| [02 API register](./02-api-register.md), [08 runtime](./08-runtime-build-integrations.md) | API-05, API-10, API-11, API-12; EXT-03…05, EXT-08…09 provider selection, resilience and duplicate routing helpers | FRP-006 |
| [02 API register](./02-api-register.md), [08 runtime](./08-runtime-build-integrations.md), [26 security](./26-frontend-security-auth-and-secrets.md) | API-07, EXT-01, AUTH-26-07 hard-coded OpenRouteService key | FRP-007 |
| [02 API register](./02-api-register.md), [03 forms](./03-forms-and-validation.md), [06 state](./06-redux-saga-state-ownership.md) | API-09, FORM-01, FORM-05, STATE-05 zero-coordinate truthiness checks | FRP-008 |
| [03 forms](./03-forms-and-validation.md) | FORM-02 stale initial schema in field validation | FRP-009 |
| [03 forms](./03-forms-and-validation.md) | FORM-03 checkbox/file immediate validation bypass | FRP-010 |
| [03 forms](./03-forms-and-validation.md) | FORM-04 fallback class masks missing availability | FRP-011 |
| [03 forms](./03-forms-and-validation.md) | FORM-07 location input loses selected coordinates while editing | FRP-012 |
| [03 forms](./03-forms-and-validation.md) | FORM-08 partial JSON config overwrites defaults | FRP-013 |
| [03 forms](./03-forms-and-validation.md), [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md), [39 session](./39-session-restoration-and-account-isolation.md) | FORM-06, PASS-21-01, UI-39-04 passenger phone persistence across accounts | FRP-014 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-FORM-01 registration requirement map | FRP-015 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-FORM-02 document type selector source | FRP-016 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-FORM-03 vehicle object sent before approval | FRP-017 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-FORM-04 multi-request non-atomic profile save | FRP-018 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-FORM-05 upload response handling | FRP-019 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-ACT-01 offer price validation | FRP-020 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-ACT-02 safe payload builder not used by retry | FRP-021 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-ACT-03 browser-local offer response state | FRP-022 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-ACT-04 local decline/hide behavior | FRP-023 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-ACT-05 local started timestamp precondition | FRP-024 |
| [04 driver forms](./04-driver-forms-and-actions.md) | DRV-ACT-06 waiting range enforcement | FRP-025 |
| [04 driver forms](./04-driver-forms-and-actions.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md) | DRV-ACT-07 optimistic driver cancellation; TERM-24-01 navigate before command resolves | FRP-026 |
| [05 page flows](./05-page-flows-and-action-gates.md), [07 Platform Interface](./07-platform-interface-fsm-legacy.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md), [37 error propagation](./37-backend-error-propagation-to-ui.md) | FLOW-01, PI-07, TERM-24-04, UI-37-01 same Map Finish failure path | FRP-027 |
| [05 page flows](./05-page-flows-and-action-gates.md) | FLOW-02 client-side position gates | FRP-028 |
| [05 page flows](./05-page-flows-and-action-gates.md) | FLOW-03 multi-stop completion semantics | FRP-029 |
| [05 page flows](./05-page-flows-and-action-gates.md) | FLOW-04 independently implemented lifecycle handlers across detailed Order page, map primary action and CardModal | FRP-030 |
| [05 page flows](./05-page-flows-and-action-gates.md), [24 terminal actions](./24-order-terminal-transitions-and-concurrent-actions.md) | FLOW-05, TERM-24-02, TERM-24-03 local mutation guards are not shared across surfaces/entry points | FRP-119 |
| [05 page flows](./05-page-flows-and-action-gates.md) | FLOW-06 cancel modal closes during request | FRP-031 |
| [05 page flows](./05-page-flows-and-action-gates.md), [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md) | FLOW-07, RATE-14-01 tips/comment omitted from rating payload | FRP-032 |
| [05 page flows](./05-page-flows-and-action-gates.md), [37 error propagation](./37-backend-error-propagation-to-ui.md) | FLOW-08, UI-37-03 rating modal closes before request result | FRP-033 |
| [06 state](./06-redux-saga-state-ownership.md), [23 cross-role sync](./23-cross-role-order-state-synchronization.md), [38 polling](./38-order-polling-stale-data-and-recovery.md) | STATE-01/02, SYNC-23-03, UI-38-03 stale detail/collection precedence | FRP-034 |
| [23 cross-role sync](./23-cross-role-order-state-synchronization.md), [38 polling](./38-order-polling-stale-data-and-recovery.md) | SYNC-23-05, UI-38-01 watcher stalls after suppressed read and failed mutation | FRP-035 |
| [38 polling](./38-order-polling-stale-data-and-recovery.md) | UI-38-02 failed mutation does not mark stale/request reconciliation | FRP-036 |
| [23 cross-role sync](./23-cross-role-order-state-synchronization.md) | SYNC-23-01 passenger polling; SYNC-23-02 Driver polling gate | FRP-037 |
| [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md), [22 driver recovery](./22-driver-reload-auth-and-map-recovery.md), [39 session](./39-session-restoration-and-account-isolation.md) | AUTH-21-03, UI-39-01/02 account-boundary state cleanup and logout/login ordering | FRP-038 |
| [19 passenger lifecycle](./19-passenger-order-lifecycle-end-to-end.md), [21 passenger recovery](./21-passenger-reload-auth-and-account-isolation.md) | Selected/pending order recovery and reload limitations | FRP-039 |
| [22 driver recovery](./22-driver-reload-auth-and-map-recovery.md) | DRV-22-08 inconsistent offer/voting simulation persistence | FRP-040 |
| [16 passenger mutations](./16-passenger-mutations-and-test-coverage.md), [17 candidate fallback](./17-passenger-choice-fallback-consistency.md) | PASS-16-01, PASS-17-01, PASS-17-04 local fallback can imply selected driver without backend readback | FRP-041 |
| [17 candidate fallback](./17-passenger-choice-fallback-consistency.md) | PASS-17-02 VotingForm vs PassengerLiveOrder selected-driver resolution | FRP-042 |
| [17 candidate fallback](./17-passenger-choice-fallback-consistency.md), [18 local state](./18-passenger-order-local-state-lifecycle.md) | PASS-17-03, rejected-choice/ETA TTL and per-order cleanup gaps | FRP-043 |
| [16 passenger mutations](./16-passenger-mutations-and-test-coverage.md), [35 API success semantics](./35-http-200-business-errors-and-api-success-semantics.md) | PASS-16-03 waiting mutation misses HTTP-200 business error; related endpoint validator mismatch | FRP-044 |
| [20 history/rating](./20-passenger-history-and-rating-submission.md) | Passenger archive/history UI consumer not found in reviewed surface | FRP-045 |
| [20 history/rating](./20-passenger-history-and-rating-submission.md), [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md) | Rating idempotency/retry/readback and multiple rating triggers | FRP-046 |
| [12 passenger action contract](./12-passenger-action-contract-and-callpaths.md), [13 passenger surface](./13-passenger-surface-actions-and-feature-flags.md), [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md) | API-12-01, API-13-01/02, API-14-03 action metadata vs handlers/actual subsystem paths | FRP-047 |
| [07 Platform Interface](./07-platform-interface-fsm-legacy.md), [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md) | PI-01, PI-05, LIFE-34-03 Passenger mutations remain Legacy-only | FRP-048 |
| [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md) | CHAT-14-01 separate Legacy realtime path | FRP-049 |
| [14 chat/SOS/rating](./14-passenger-chat-sos-rating.md) | SOS-14-01 SOS maps to cancel-with-reason | FRP-050 |
| [26 security](./26-frontend-security-auth-and-secrets.md) | AUTH-26-01 token persistence in localStorage | FRP-051 |
| [08 runtime](./08-runtime-build-integrations.md), [26 security](./26-frontend-security-auth-and-secrets.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | BUILD-01, AUTH-26-02, PUB-30-13 shared FSM token browser exposure | FRP-052 |
| [26 security](./26-frontend-security-auth-and-secrets.md) | AUTH-26-03 WebSocket token in query string | FRP-053 |
| [26 security](./26-frontend-security-auth-and-secrets.md) | AUTH-26-04 full Google login input logging | FRP-054 |
| [26 security](./26-frontend-security-auth-and-secrets.md) | AUTH-26-05 missing frontend route-role guards | FRP-055 |
| [26 security](./26-frontend-security-auth-and-secrets.md), [45 runtime config](./45-runtime-config-and-dynamic-html-trust-boundaries.md) | AUTH-26-06, CFG-45-02 checkbox HTML sink | FRP-056 |
| [08 runtime](./08-runtime-build-integrations.md), [45 runtime config](./45-runtime-config-and-dynamic-html-trust-boundaries.md) | EXT-07, CFG-45-01 executable remote tenant JS | FRP-057 |
| [44 formula eval](./44-order-pricing-formula-browser-code-execution.md) | SEC-44-01 backend-returned formula reaches eval() | FRP-058 |
| [46 support navigation](./46-tenant-configured-support-navigation.md) | NAV-46-01 window.open tenant URL without scheme/opener controls | FRP-059 |
| [47 URL/Saga](./47-url-query-double-decoding-and-saga-failure.md) | URL-47-01 auth_hash double decode/root Saga failure | FRP-060 |
| [47 URL/Saga](./47-url-query-double-decoding-and-saga-failure.md) | URL-47-02 referral prefill double decode | FRP-061 |
| [49 diagnostic export](./49-url-query-inputs-diagnostic-export-and-navigation.md) | URL-49-01 raw URL query included in debug export | FRP-062 |
| [48 emulator gate](./48-driver-emulator-url-gate-override.md) | EMU-48-01 public query flag disables strict emulator gate | FRP-063 |
| [09 pilot gates](./09-test-execution-and-pilot-gates.md), [32 PIN/Offer](./32-boarding-code-and-offer-contracts.md) | PILOT-GATE-01 incorrect well-formed PIN reportedly accepted by live backend | FRP-064 |
| [09 pilot gates](./09-test-execution-and-pilot-gates.md), [32 PIN/Offer](./32-boarding-code-and-offer-contracts.md), [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md) | PILOT-GATE-02 Offer marker/classification discrepancy; mode semantics affect Arrived→Started path | FRP-065 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | P0-PRICE-33-01 RUB default / required MAD tenant config | FRP-066 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | P1-PRICE-33-02 global currency formatting ignores order currency | FRP-067 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | P1-PRICE-33-03 per-km fallback uses call-rate default | FRP-068 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | P1-PRICE-33-04 customer price display/calculation gate mismatch | FRP-069 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | P1-PRICE-33-05 submit_rice typo | FRP-070 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | P1-PRICE-33-06 frontend final-price truncation and authority gap | FRP-071 |
| [33 pricing](./33-pricing-currency-and-fare-contract.md) | Quote expiry / price immutability not visible in reviewed frontend path | FRP-072 |
| [34 lifecycle matrix](./34-order-lifecycle-transition-and-transport-matrix.md) | LIFE-34-01/02 lifecycle command boundary and mode-specific transition branches | FRP-073 |
| [35 API success](./35-http-200-business-errors-and-api-success-semantics.md) | API-35-01, API-35-02, API-35-04 response classifier disagreement and caller-dependent business-error detection | FRP-074 |
| [35 API success](./35-http-200-business-errors-and-api-success-semantics.md), [02 API register](./02-api-register.md) | API-35-03 `postDrive` suppresses follow-up Voting confirmation failure after order creation | FRP-120 |
| [36 direct mutations](./36-direct-api-mutation-paths-bypassing-gateway.md) | API-36-01…03 direct mutation paths bypass Gateway | FRP-075 |
| [37 error propagation](./37-backend-error-propagation-to-ui.md) | UI-37-02 Start rejection; UI-37-04 along-the-way failures suppressed | FRP-076 |
| [37 error propagation](./37-backend-error-propagation-to-ui.md) | UI-37-05 singleton MessageModal | FRP-077 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-01 new idempotency key on retry | FRP-078 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-02 no explicit FSM command POST deadline | FRP-079 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-03 status 404 terminal immediately | FRP-080 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-04 fixed status polling interval | FRP-081 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-05 timeout is not command cancellation | FRP-082 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-06 no explicit stale-data signal | FRP-083 |
| [25 timeouts](./25-api-failures-timeouts-and-recovery.md) | TERM-25-07 no polling backoff | FRP-084 |
| [40 car consistency](./40-driver-cars-and-capacity-consistency.md) | UI-40-01 primary vs driven car state | FRP-085 |
| [40 car consistency](./40-driver-cars-and-capacity-consistency.md) | UI-40-02 same-user car-list reload suppressed after logout/login | FRP-086 |
| [40 car consistency](./40-driver-cars-and-capacity-consistency.md) | UI-40-03 silent four-seat capacity fallback | FRP-087 |
| [40 car consistency](./40-driver-cars-and-capacity-consistency.md) | UI-40-04 car creation and list refresh not awaited as one operation | FRP-088 |
| [40 car consistency](./40-driver-cars-and-capacity-consistency.md) | UI-40-05 active vehicle and user profile contract not reconciled after car update | FRP-089 |
| [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md) | UI-41-01 no ordinary Driver publisher | FRP-090 |
| [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md) | UI-41-02/03 stale GPS fix and persisted coordinates without age gate | FRP-091 |
| [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md), [42 location contract](./42-backend-location-contract-and-dispatch-dependency.md) | UI-41-04, UI-42-02 no freshness/accuracy in request; timestamp ignored | FRP-092 |
| [41 GPS](./41-driver-gps-acquisition-transmission-and-stale-position-recovery.md) | UI-41-05 emulator sampler retains stale point | FRP-093 |
| [42 location contract](./42-backend-location-contract-and-dispatch-dependency.md) | UI-42-01/03 backend location persistence/dispatch and update/readback evidence unavailable | FRP-094 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-01 registration multi-file MIME validation | FRP-095 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-05 avatar file-type/size validation boundary | FRP-128 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-02 missing explicit size/count limits | FRP-096 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-03 private:0 upload flag | FRP-097 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-04 upload response normalization | FRP-098 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-06 object URL revocation | FRP-099 |
| [27 uploads](./27-file-upload-and-user-content-security.md) | FILE-27-07 Sandbox import bounds/schema/depth | FRP-100 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-02 webpack-dev-server 5.2.0 advisory match | FRP-129 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-03 PostCSS 8.5.2 advisory match | FRP-130 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-04 minimatch 3.0.4 advisory match | FRP-131 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-05 nested loader-utils 1.2.3 advisory match | FRP-132 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-06 nested cross-spawn 7.0.1 advisory match | FRP-133 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-07 Axios 0.21.4 advisory match | FRP-134 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-12 micromatch 3.1.10 advisory match | FRP-135 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-01 missing automated advisory gate | FRP-102 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-08 vendored package provenance/ownership | FRP-121 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-09 alternate `package_fixed.json` manifest | FRP-122 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-10 install scripts in dependency tree | FRP-123 |
| [28 supply chain](./28-dependencies-and-supply-chain.md) | SUPPLY-28-11 incomplete license metadata | FRP-124 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-01 minification disabled | FRP-104 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-02 CORS origin trailing slash | FRP-105 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-03 response headers absent from repository config | FRP-106 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-04 duplicate Vercel config in public output | FRP-107 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-05 service-worker cleanup | FRP-108 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-06 analytics monkey-patching | FRP-109 |
| [29 deployment](./29-production-deployment-and-browser-delivery.md) | DEPLOY-29-07 cache policy sensitive paths | FRP-110 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-01/02 tracked/browser emulator credentials | FRP-111 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-03 emulator controls exposed through application page composition | FRP-112 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-04 emulator operations mutate backend state | FRP-136 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-05 Check action may mutate backend state | FRP-137 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-06 Stop does not guarantee backend drivers offline | FRP-138 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md), [09 pilot gates](./09-test-execution-and-pilot-gates.md) | PUB-30-07, PILOT-GATE-04 CI traces/artifacts retention and secret review | FRP-113 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-08 internal reports/configuration in public directory | FRP-114 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-17 environment files not explicitly ignored | FRP-125 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-09 public mock map data used by route path | FRP-115 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-10 unused public custom UI assets | FRP-139 |
| [08 runtime](./08-runtime-build-integrations.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | EXT-05, PUB-30-12 Leaflet package/CDN version mismatch | FRP-116 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-11 Create React App identity remains in web manifest | FRP-117 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-15 application name/version metadata mismatch | FRP-126 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-15 Node.js documentation/package-engine mismatch | FRP-140 |
| [08 runtime](./08-runtime-build-integrations.md), [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | BUILD-04 and PUB-30-16 tracked version metadata mutation during build lifecycle | FRP-127 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-16 build lifecycle mutates tracked version metadata | FRP-127 |
| [30 public artifacts](./30-public-repository-artifacts-emulator-and-ci-exposure.md) | PUB-30-14 stale/test-only WhatsApp endpoint and key constants | FRP-118 |

| [28 supply chain](./28-dependencies-and-supply-chain.md) | Historical composite alias retained for traceability; its source observations are now mapped individually to FRP-121…FRP-124 | FRP-103 (alias) |

## Coverage and limitations

- Stage 01 is inventory context, not a defect list.
- Stage 10 reconciles the 68-item QA registry; QA IDs remain source IDs and are not silently equated to FRP IDs.
- Stages 15, 31 and 43 primarily reconcile test evidence; missing tests are not automatically defects.
- Stage 50 verifies documentation integrity only.
- Findings from stages 32–33 and 42 include backend/tenant evidence dependencies; they remain separately identified and will later be matched to backend operations only after that registry exists.
- This crosswalk is a first pass. It intentionally records uncertain boundaries rather than inventing certainty.
