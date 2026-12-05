# Frontend Problem Register — initial normalization v0.1

## Purpose and status

- Attribute matrix: [FRONTEND-PROBLEM-ATTRIBUTES.md](./FRONTEND-PROBLEM-ATTRIBUTES.md) — normalized classification, role/operation, evidence grade, dependencies and proposed closure evidence (Stage 53).


This is the first normalized candidate register derived from audit stages 01–50. It is **not** a replacement for the 50 source reports or the closure matrix. It separates candidate problems from observations, architecture/contract dependencies, and evidence gaps.

- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch at extraction: `audit/frontend-inventory@00f2192b65be5482e457f09fa5d5c64447666feb`
- Register IDs: `FRP-001…FRP-127` (118 original IDs retained; nine additional IDs split independently actionable composite candidates); IDs are stable once committed. Do not renumber; retire an ID with a disposition if later disproved or merged.
- All records are OPEN / NOT REMEDIATED unless explicitly described as an evidence gap or external dependency.
- “Source-confirmed” means the cited report observed the behavior in the pinned source; it does not mean a live user incident was reproduced.
- Priority is copied only where the existing closure matrix explicitly supports it. Otherwise it remains “not individually normalized”; this stage does not re-prioritize.
- “Candidate” means the problem boundary may still split or merge after detailed observation-level review.

## Entity rules

1. A source report finding is an **observation**, not automatically a unique problem.
2. A problem may have multiple observations, but merge only when the underlying mechanism and remediation boundary are materially the same.
3. Different code paths in one screen remain separate when they can fail independently.
4. A feature/architecture limitation is not silently promoted to a defect; its product/contract status is marked “needs decision”.
5. Test absence is an evidence gap, not a runtime defect.
6. Backend/deployment dependencies retain their own identity and are not assigned invented backend IDs.

## Register

| Problem ID | Candidate problem | Category | Source observations | Priority | Evidence / confirmation | Current disposition |
|---|---|---|---|---|---|---|
| FRP-001 | Shared FormData wrapper omits meaningful falsy values | API / validation | API-01 | Not individually normalized | Source-confirmed | Open; verify affected fields and payload contracts |
| FRP-002 | Area routing can return mock-backed data instead of a verified live route | API / integration | API-02, API-08 | Not individually normalized | Source-confirmed; runtime selection needs proof | Open; establish intended pilot provider |
| FRP-003 | Voting arrival / code-confirmation path can report synthetic success | Order lifecycle / API | API-03; stage 11 boarding path | P0 dependency only where it intersects PIN authority | Source-confirmed frontend stub; server semantics separate | Open; replace or explicitly isolate stub |
| FRP-004 | Position notification uses plain HTTP | API / transport security | API-04 | Not individually normalized | Source-confirmed | Open; verify endpoint reachability and transport owner |
| FRP-005 | Trip retrieval arguments do not constrain returned trip type | API / data correctness | API-06 | Not individually normalized | Source-confirmed | Open; define endpoint contract and tests |
| FRP-006 | Route/geocoding provider chain has inconsistent timeout, fallback and resilience policy | Integration / reliability | API-05, API-10, API-11, API-12; EXT-03, EXT-04, EXT-05, EXT-08, EXT-09 | Not individually normalized | Mixed: source facts plus deployment questions | Candidate group; split provider-specific defects after contract review |
| FRP-007 | OpenRouteService credential is embedded in browser source | Security / secrets | API-07, EXT-01, AUTH-26-07 | P1/P2 per source and deployment reachability | Source-confirmed | Open; rotate/restrict key and move privileged access server-side |
| FRP-008 | Valid zero-valued coordinates are treated as missing across several frontend paths | Validation / geolocation | API-09, FORM-01, FORM-05, STATE-05 | Not individually normalized | Source-confirmed; same truthiness mechanism, multiple call sites | Merged candidate; preserve each call-site observation in crosswalk |
| FRP-009 | JSONForm validation retains an initial schema instead of following updated schema | Forms / validation | FORM-02 | Not individually normalized | Source-confirmed | Open |
| FRP-010 | Checkbox and file controls do not trigger immediate field validation consistently | Forms / validation | FORM-03 | Not individually normalized | Source-confirmed | Open |
| FRP-011 | Passenger resolver fallback can conceal missing availability/class information | Forms / validation | FORM-04 | Not individually normalized | Source-confirmed | Open |
| FRP-012 | Editing location text can detach the selected coordinates from the visible address | Forms / state | FORM-07 | Not individually normalized | Source-confirmed | Open |
| FRP-013 | Partial JSON form configuration overwrites defaults with undefined values | Forms / configuration | FORM-08 | Not individually normalized | Source-confirmed | Open |
| FRP-014 | Passenger phone persists across account boundaries on a shared browser | Session / local storage | FORM-06, PASS-21-01, UI-39-04 | P1/P2 within account-isolation track | Source-confirmed | Open; scope or clear by authenticated user |
| FRP-015 | Driver registration requirements depend on a runtime requirement map | Driver registration / configuration | DRV-FORM-01 | Not individually normalized | Source-confirmed; intended contract not fully established | Open; verify tenant contract |
| FRP-016 | Driver document-type selector is populated from vehicle models | Driver registration / data mapping | DRV-FORM-02 | Not individually normalized | Source-confirmed; semantic correctness needs product confirmation | Needs contract decision |
| FRP-017 | Driver registration sends a vehicle object before approval | Driver registration / lifecycle | DRV-FORM-03 | Not individually normalized | Source-confirmed; backend acceptance semantics unknown | Needs contract decision |
| FRP-018 | Driver profile save spans multiple requests without atomic completion | Driver profile / consistency | DRV-FORM-04 | Not individually normalized | Source-confirmed | Open; define partial-failure recovery |
| FRP-019 | Driver document upload response is not surfaced as an explicit failure when expected ID is absent | Upload / error handling | DRV-FORM-05 | Not individually normalized | Source-confirmed | Open |
| FRP-020 | Offer price lacks explicit validation at the driver action boundary | Order actions / validation | DRV-ACT-01 | Not individually normalized | Source-confirmed | Open |
| FRP-021 | Safe offer/voting payload builder exists but retry path does not use it | API / order actions | DRV-ACT-02 | Not individually normalized | Source-confirmed | Open; verify server payload contract |
| FRP-022 | Driver offer response state is partly browser-local | Order state / persistence | DRV-ACT-03 | Not individually normalized | Source-confirmed | Open; distinguish authoritative from presentation state |
| FRP-023 | Declining a client-selected offer is implemented as local hide/decline behavior | Order actions / semantics | DRV-ACT-04 | Not individually normalized | Source-confirmed; intended product semantics need decision | Needs contract decision |
| FRP-024 | Driver Finish action depends on a local started timestamp | Order lifecycle / state | DRV-ACT-05 | Not individually normalized | Source-confirmed | Open; define server-authoritative precondition |
| FRP-025 | Waiting-time action has no visible client-side range enforcement | Order actions / validation | DRV-ACT-06 | Not individually normalized | Source-confirmed; server validation unknown | Open; backend contract dependency |
| FRP-026 | Driver cancellation can update local presentation optimistically before server confirmation | Order lifecycle / error handling | DRV-ACT-07, TERM-24-01 | P1/P2 lifecycle track | Source-confirmed | Open; reconcile after response/failure |
| FRP-027 | Driver Map Finish failure is treated as completion for navigation/context closure | Order lifecycle / error handling | FLOW-01, PI-07, TERM-24-04, UI-37-01 | P1/P2 lifecycle track | Same failure path confirmed across reports | Merged duplicate observations; open |
| FRP-028 | Position/action gates are enforced in frontend without proving server authority | Authorization / lifecycle | FLOW-02 | P0/P1 depends on server contract | Source-confirmed frontend gate; server enforcement unverified | Deferred server authorization evidence |
| FRP-029 | Multi-stop completion semantics differ from ordinary completion and lack one explicit accepted contract | Order lifecycle / contract | FLOW-03 | Not individually normalized | Source-observed behavior; contract status unclear | Needs product/backend decision |
| FRP-030 | Lifecycle handlers are independently implemented across the detailed Order page, map primary action and CardModal | Order lifecycle / architecture | FLOW-04 | P1 lifecycle track | Source-confirmed; cross-surface behavioral divergence is source-observed | Open; preserve shared Gateway boundary and test each supported surface |
| FRP-119 | Order mutation locks are not shared across Driver/Passenger lifecycle surfaces and Passenger finish entry points | State / concurrency | FLOW-05, TERM-24-02, TERM-24-03 | P1 lifecycle track | Source-confirmed local guards differ; concurrent backend outcome not reproduced | Open; shared client command lock is not a substitute for backend idempotency |
| FRP-031 | Passenger cancellation modal can close while its request is still in flight | UI state / concurrency | FLOW-06 | Not individually normalized | Source-confirmed | Open |
| FRP-032 | Rating form collects tips/comment but does not include them in the rating request | Rating / API payload | FLOW-07, RATE-14-01 | P1/P2 functional track | Source-confirmed | Open |
| FRP-033 | Rating modal closes before submission result is known | Rating / error handling | FLOW-08, UI-37-03 | P1/P2 lifecycle track | Same behavior independently observed | Merged duplicate observations; open |
| FRP-034 | Full order-detail projection can mask newer collection data | Redux / stale state | STATE-01, STATE-02, SYNC-23-03, UI-38-03 | P1/P2 state-consistency track | Source-confirmed | Merged observations of the same dual-projection freshness problem |
| FRP-035 | Order watcher can stall when a read is suppressed during mutation and the mutation then fails | Polling / recovery | SYNC-23-05, UI-38-01 | P1 lifecycle/recovery track | Source-confirmed | Open |
| FRP-036 | Failed mutations do not reliably mark data stale or trigger reconciliation | Polling / recovery | UI-38-02 | P1 lifecycle/recovery track | Source-confirmed | Open; distinct from watcher-stall mechanism |
| FRP-037 | Passenger order refresh is polling-based; Driver collection polling is conditional on emulatorOrdersEnabled | Realtime / state synchronization | SYNC-23-01, SYNC-23-02 | P1/P2 cross-role track | Source-confirmed; operational impact requires runtime evidence | Open; verify deployed mode |
| FRP-038 | Login/logout does not guarantee an unconditional account-boundary reset of order, modal and domain state | Session / account isolation | AUTH-21-03, UI-39-01, UI-39-02; stage 22 account-switch findings | P1 | Source-confirmed | Open; reset must not depend on remote logout success |
| FRP-039 | Passenger active/selected/pending order context is not fully restored after reload | Session / lifecycle recovery | Stage 19 recovery gaps; stage 21 sections 5–7 | P1/P2 account/recovery track | Source-confirmed limits; exact product recovery contract needs decision | Open / needs recovery contract |
| FRP-040 | Driver offer/voting simulation keys have inconsistent startup cleanup and expiry | Local storage / driver state | DRV-22-08 | Not individually normalized | Source-confirmed | Open; isolate simulation state from real order state |
| FRP-041 | Passenger local candidate fallback can display a driver as selected without confirmed backend assignment/readback | Order selection / consistency | PASS-16-01, PASS-17-01, PASS-17-04 | P1/P2 functional track | Source-confirmed local fallback; user incident not established | Open; do not equate local fallback with server assignment |
| FRP-042 | VotingForm and PassengerLiveOrder resolve the selected driver differently for the same local choice | Order selection / UI consistency | PASS-17-02 | Not individually normalized | Source-confirmed | Open |
| FRP-043 | Candidate/rejected-choice/ETA state lacks consistent user/tenant scope, TTL and per-order cleanup | Local storage / lifecycle | PASS-17-03; stage 18 sections 3–5 and 8–10 | P1/P2 state track | Source-confirmed | Open |
| FRP-044 | Waiting-time mutation can treat HTTP-200 business-error response as success | API / business-error handling | PASS-16-03; API-35-01, API-35-02 | P1/P2 API semantics track | Source-confirmed | Open; preserve endpoint-specific response contract |
| FRP-045 | Passenger archive/history UI consumer is not present in the reviewed surface | Passenger history / product completeness | Stage 20 sections 2 and 5 | Not individually normalized | Source-observed absence in reviewed source; product requirement unconfirmed | Needs product decision |
| FRP-046 | Rating idempotency, retry and durable readback are not established | Rating / API contract / test gap | Stage 20 sections 3–6; FLOW-14-02 | P1/P2 test/contract track | Evidence gap, not proven duplicate-charge defect | Open evidence gate |
| FRP-047 | Passenger Action Contract advertises actions beyond the implemented Gateway handlers; UI metadata is not proof of command dispatch | Architecture / action contract | API-12-01, API-13-01, API-13-02, API-14-03 | Not individually normalized | Source-confirmed mismatch; five UI command dispatches not found in reviewed path | Needs contract decision; do not claim those commands are currently dispatched |
| FRP-048 | Passenger lifecycle mutations remain on Legacy API while Driver FSM lifecycle is partial | Architecture / transport boundary | PI-01, PI-05, LIFE-34-03 | P1/P2 architecture track | Source-confirmed | Open; define accepted pilot scope, not automatically a defect |
| FRP-049 | Chat uses a separate Legacy realtime subsystem outside the Passenger action path | Realtime / architecture | CHAT-14-01, API-14-03 | Not individually normalized | Source-confirmed; delivery/authorization unverified | Needs backend/realtime acceptance |
| FRP-050 | SOS action maps to cancellation with a reason rather than a distinct incident dispatch | Product semantics / safety workflow | SOS-14-01 | High product-semantic concern; no P-level reassigned here | Source-confirmed mapping; actual server incident handling unknown | Needs explicit product/backend decision |
| FRP-051 | API tokens are persisted in localStorage | Security / session storage | AUTH-26-01 | P1/P2 security track | Source-confirmed | Open; threat model and mitigation required |
| FRP-052 | Shared FSM bearer token is injected into browser bundle through public build configuration | Security / secrets | BUILD-01, AUTH-26-02, PUB-30-13 | P0 pilot gate | Source-confirmed browser exposure | Open; rotate/revoke and replace with user-scoped server authorization |
| FRP-053 | WebSocket token may be transmitted in URL query string | Security / credential transport | AUTH-26-03 | P1/P2 security track | Source-confirmed path; actual deployed use unverified | Open |
| FRP-054 | Google login logs the full authentication input object | Security / logging | AUTH-26-04 | P1/P2 security track | Source-confirmed | Open; redact credentials and personal data |
| FRP-055 | Application routes lack explicit authentication/role guards | Security / route access | AUTH-26-05 | P1/P2; server authorization remains separate | Source-confirmed frontend routing behavior | Open; never treat client guards as server authorization |
| FRP-056 | JSON form checkbox label is rendered through an HTML injection sink | Security / HTML trust | AUTH-26-06, CFG-45-02 | P1/P2 security track | Source-confirmed sink; attacker-controlled publishing path unverified | Open; text-only or safe sanitization |
| FRP-057 | Runtime tenant selector loads remote executable JavaScript without a strict allowlist | Security / runtime configuration | EXT-07, CFG-45-01 | P1 | Source-confirmed loading path; tenant publishing permissions unverified | Open |
| FRP-058 | Backend-returned pricing formula is executed through browser eval() | Security / code execution | SEC-44-01 | P1 | Source-confirmed; formula authoring permissions unverified | Open |
| FRP-059 | Tenant-configured support destination is passed to window.open without scheme validation/opener isolation | Security / navigation | NAV-46-01 | P2 | Source-confirmed sink; tenant value and write permissions unverified | Open |
| FRP-060 | OAuth auth_hash is decoded twice and malformed input can fail root-saga startup | URL parsing / resilience | URL-47-01 | P1 | Source-confirmed failure mechanism; runtime regression not run | Open |
| FRP-061 | Referral prefill parameters are decoded twice and malformed input can throw in component effects | URL parsing / resilience | URL-47-02 | Not individually normalized | Source-confirmed failure mechanism; runtime regression not run | Open |
| FRP-062 | Diagnostic export can retain raw URL query credentials | Privacy / diagnostic export | URL-49-01 | P2 | Source-confirmed serialization path; exposure depends on credential present and export sharing | Open |
| FRP-063 | Public query flag persistently disables strict Driver emulator-only empty-order gate | Security / test-control exposure | EMU-48-01 | P1 if production-reachable; otherwise P2 | Source-confirmed flag path; production reachability/server authorization unverified | Conditional open |
| FRP-064 | Boarding PIN authority is not established by frontend shape validation; prior live evidence reports acceptance of an incorrect well-formed PIN | Backend contract / authorization dependency | PILOT-GATE-01; stage 32 | P0 pilot blocker | Documented live-backend evidence in audit; not a frontend-only fix | Deferred backend/integration; keep as a distinct cross-layer problem |
| FRP-065 | Offer classification depends on an unstable/non-canonical backend field | API contract / order mode | PILOT-GATE-02; stage 32; LIFE-34-02 | P0 pilot blocker | Documented live-tenant readback discrepancy plus source tracing | Deferred contract; define canonical mode field |
| FRP-066 | Morocco currency acceptance depends on tenant config overriding RUB defaults with MAD | Pricing / tenant configuration | P0-PRICE-33-01 | P0 pilot gate | Source default confirmed; actual tenant config unverified | Deferred deployment acceptance |
| FRP-067 | Currency formatting is global and does not use the order's stored currency | Pricing / data model | P1-PRICE-33-02 | P1/P2 pricing track | Source-confirmed | Open |
| FRP-068 | Per-kilometer fare fallback references call-rate default instead of its declared rate | Pricing / calculation | P1-PRICE-33-03 | P1 | Source-confirmed | Open |
| FRP-069 | Customer-price display and calculation use inconsistent feature-flag gates | Pricing / state consistency | P1-PRICE-33-04 | P1 | Source-confirmed | Open |
| FRP-070 | Numeric final-price calculation uses submit_rice instead of submit_price | Pricing / calculation | P1-PRICE-33-05 | P1 | Source-confirmed | Open |
| FRP-071 | Frontend final-price truncation/source of truth is not reconciled with backend settlement | Pricing / contract | P1-PRICE-33-06 | P1/P2 pricing track | Frontend truncation confirmed; backend settlement unknown | Deferred contract/readback |
| FRP-072 | Quote expiry/immutability contract is not visible in reviewed frontend flow | Pricing / contract evidence | Stage 33 section 4 | Not individually normalized | Bounded source observation; does not prove backend lacks expiry | Needs backend contract evidence |
| FRP-073 | Lifecycle command boundary and Arrived→Started semantics are distributed across role/mode branches | Architecture / order lifecycle | LIFE-34-01, LIFE-34-02 | P1/P2 lifecycle track | Source-confirmed | Open; align with server state-transition contract |
| FRP-074 | API/Gateway/Redux response-success classifiers disagree or defer business-error detection to callers | API / error semantics | API-35-01, API-35-02, API-35-04 | P1 | Source-confirmed | Open; define endpoint contracts and one shared classifier |
| FRP-120 | Order creation can be reported successful when its follow-up Voting confirmation mutation fails | Order creation / partial success | API-35-03; API register `postDrive` follow-up confirmation | P1/P0 only if Voting confirmation is pilot-authoritative | Source-confirmed suppressed follow-up failure; server-side order creation may already have succeeded | Open; model partial success explicitly and reconcile confirmation separately |
| FRP-075 | Direct API mutation paths bypass the common Gateway and have separate response handling | Architecture / mutation boundary | API-36-01, API-36-02, API-36-03 | P1/P2 architecture track | Source-confirmed | Open; enumerate and govern exceptions |
| FRP-076 | Driver Start and along-the-way lifecycle failures are not consistently surfaced/recovered | Order lifecycle / error handling | UI-37-02, UI-37-04 | P1/P2 lifecycle track | Source-confirmed | Open |
| FRP-077 | MessageModal is a singleton rather than a queue for concurrent messages | UI state / concurrency | UI-37-05 | Not individually normalized | Source-confirmed | Open; determine whether concurrent messages are valid |
| FRP-078 | FSM command retry generates a new idempotency key | API / concurrency | TERM-25-01 | P1 lifecycle track | Source-confirmed | Open; preserve command identity across retry |
| FRP-079 | FSM Command POST has no explicit request deadline | API / timeout | TERM-25-02 | P1/P2 recovery track | Source-confirmed | Open |
| FRP-080 | FSM status 404 is treated as immediately terminal | API / state polling | TERM-25-03 | Not individually normalized | Source-confirmed; server semantics need contract | Needs contract decision |
| FRP-081 | FSM status polling uses fixed interval without backoff/jitter | API / resilience | TERM-25-04 | P2 hardening candidate | Source-confirmed | Open |
| FRP-082 | Completion timeout is not equivalent to command cancellation, but UI recovery does not fully resolve ambiguity | API / timeout recovery | TERM-25-05 | P1/P2 recovery track | Source-confirmed distinction; backend command outcome remains unknown | Open |
| FRP-083 | Polling recovery lacks an explicit stale-data signal | State / observability | TERM-25-06 | P1/P2 recovery track | Source-confirmed | Open |
| FRP-084 | Poll failures retry at normal cadence without backoff | API / resilience | TERM-25-07 | P2 hardening candidate | Source-confirmed | Open |
| FRP-085 | Primary car and currently driven car are used inconsistently | Driver profile / vehicle state | UI-40-01 | P2 | Source-confirmed | Open |
| FRP-086 | Same-user car-list reload can be suppressed after logout/login | Driver state / cache | UI-40-02 | P2 | Source-confirmed | Open |
| FRP-087 | Capacity fallback silently assumes four seats | Driver profile / data defaults | UI-40-03 | P2 | Source-confirmed | Open |
| FRP-088 | Car creation and list refresh are not awaited as one operation | Driver profile / async consistency | UI-40-04 | P2 | Source-confirmed | Open |
| FRP-089 | Car update does not fully reconcile active vehicle and user profile contract | Driver profile / state consistency | UI-40-05 | P2 | Source-confirmed | Open |
| FRP-090 | Ordinary non-emulator Driver session has no source-visible location publisher | GPS / core functionality | UI-41-01 | P1/P0 pilot acceptance dependency | Source-confirmed within inspected source; deployed native publisher not ruled out | Open; verify actual app runtime |
| FRP-091 | Failed GPS read retains old fix and persisted map coordinates ignore age | GPS / stale data | UI-41-02, UI-41-03 | P1/P2 | Source-confirmed | Open |
| FRP-092 | Location request omits GPS freshness/accuracy metadata; consumer ignores snapshot timestamp | GPS / API contract | UI-41-04, UI-42-02 | P1/P2 | Source-confirmed frontend behavior | Open; backend freshness contract deferred |
| FRP-093 | Emulator GPS sampler can retain an old point after jump/failures | GPS / test tooling | UI-41-05 | P2 | Source-confirmed | Open; isolate emulator behavior |
| FRP-094 | Dispatch depends on previously registered driver location, but persistence/expiry/dispatch rules are unavailable in frontend repository | Backend dependency / dispatch | UI-42-01, UI-42-03 | Deferred backend/integration | Evidence boundary, not a confirmed frontend defect | Deferred; map to backend operation later |
| FRP-095 | Upload MIME validation checks only the first file and avatar selection accepts arbitrary file type | Upload / validation | FILE-27-01, FILE-27-05 | P1/P2 security track | Source-confirmed | Open; server validation is separate |
| FRP-096 | Upload flow has no explicit frontend file size/count limit | Upload / resource control | FILE-27-02 | P1/P2 security track | Source-confirmed | Open; backend limits unverified |
| FRP-097 | Upload request marks file private flag as 0 | Upload / privacy | FILE-27-03 | P1/P2 privacy track | Source-confirmed request field; actual ACL behavior unverified | Open; backend ACL dependency |
| FRP-098 | Upload response is not normalized/validated in API wrapper | Upload / error handling | FILE-27-04 | P2 | Source-confirmed | Open |
| FRP-099 | Object URLs are not revoked in reviewed image-loading paths | Resource lifecycle / memory | FILE-27-06 | P2 | Source-confirmed | Open |
| FRP-100 | Sandbox JSON import lacks visible size/schema/depth validation | Import / resource safety | FILE-27-07 | P1/P2 security track | Source-confirmed | Open |
| FRP-101 | Lockfile includes packages in published advisory ranges | Supply chain / dependencies | SUPPLY-28-02…07, SUPPLY-28-12 | P1/P2; reachability not fully established | Version-range matches confirmed; exploitability/reachability unverified | Open; rerun current advisory audit |
| FRP-102 | E2E workflow has no explicit automated dependency-advisory gate | Supply chain / CI | SUPPLY-28-01 | P1/P2 | Source-confirmed workflow gap | Open |
| FRP-103 | Legacy composite alias for supply-chain governance observations; see FRP-121…FRP-124 | Superseded grouping / alias | SUPPLY-28-08…11 | Not independently prioritized | Original source observations retained; no observation discarded | Superseded grouping; do not create remediation task against alias |
| FRP-121 | Vendored local package provenance and maintenance ownership are not established | Supply chain / provenance | SUPPLY-28-08 | P2 technical-debt candidate | Source-confirmed local vendored package; provenance/ownership not established | Open; establish source, owner, patch process and license |
| FRP-122 | Alternate `package_fixed.json` creates a second manifest-like dependency definition | Build / dependency governance | SUPPLY-28-09 | P2 technical-debt candidate | Source-confirmed file presence; active build usage requires verification | Open; identify consumers or retire the alternate manifest |
| FRP-123 | Dependency install scripts are present without a documented allowlist/review policy | Supply chain / build execution | SUPPLY-28-10 | P2 hardening candidate | Source-confirmed six lockfile packages declare install scripts; execution path depends on install policy | Open; document trusted scripts and enforce install policy |
| FRP-124 | License metadata is incomplete for many lockfile entries | Supply chain / legal governance | SUPPLY-28-11 | P2 technical-debt candidate | Source-confirmed metadata gaps; legal impact requires review | Open; generate and review a complete dependency license inventory |
| FRP-104 | Production JavaScript minification is explicitly disabled | Build / delivery | DEPLOY-29-01 | P2 hardening candidate | Source-confirmed | Open; verify performance and source-map policy |
| FRP-105 | Global CORS origin value contains a trailing slash | Deployment / configuration | DEPLOY-29-02 | P1/P2 conditional | Source-confirmed config; effective browser behavior unverified | Deployment evidence required |
| FRP-106 | Security response headers are not declared in repository Vercel config | Deployment / security | DEPLOY-29-03 | P1/P2 | Source-confirmed repository config; upstream CDN headers unverified | Deployment evidence required |
| FRP-107 | Duplicate Vercel configuration is copied into public build output | Build / public artifacts | DEPLOY-29-04 | P2 | Source-confirmed | Open |
| FRP-108 | Service-worker cleanup behavior is aggressively unregistering/clearing | Browser delivery / cache | DEPLOY-29-05 | P2 | Source-confirmed; intended offline/cache behavior needs decision | Needs product/deployment decision |
| FRP-109 | Analytics guard globally monkey-patches browser network and DOM primitives | Runtime integration / compatibility | DEPLOY-29-06, EXT-06 | P1/P2 | Source-confirmed | Open; test side effects and remove global patch if unnecessary |
| FRP-110 | Public cache policy requires review for sensitive paths | Deployment / privacy | DEPLOY-29-07 | P1/P2 conditional | Source-observed policy; deployed headers unverified | Deployment evidence required |
| FRP-111 | Tracked emulator configuration and browser emulator source contain account credentials | Security / secret exposure | PUB-30-01, PUB-30-02 | P0 pilot gate | Source-confirmed exposure; validity unknown | Open; rotate without reproducing values |
| FRP-112 | Emulator UI is exposed and can mutate real backend state; Check is not reliably read-only and Stop may not stop backend driver | Test controls / production safety | PUB-30-03…06 | P0 production-gating dependency | Source-confirmed behavior; production reachability needs proof | Open; remove or strongly isolate |
| FRP-113 | CI failure traces/artifacts may retain session tokens and are retained | CI / privacy | PUB-30-07, PILOT-GATE-04 | P1/P2 | Retention path confirmed; actual secret presence varies by artifact | Open; inspect all artifacts and redaction |
| FRP-114 | Internal reports and development/configuration files are present under the public directory | Public artifact exposure | PUB-30-08 | P1/P2 | Source-confirmed | Open; enforce a public-output allowlist and inspect deployed artifacts |
| FRP-125 | Frontend `.gitignore` does not explicitly exclude environment files | Repository hygiene / secret prevention | PUB-30-17 | P1/P2 preventive control | Source-confirmed ignore-rule gap; no current tracked production env file established | Open; add explicit ignore rules and scan repository history |
| FRP-115 | Public mock map data and unused assets increase payload and expose non-production material | Build / performance / artifacts | PUB-30-09, PUB-30-10 | P2 | Source-confirmed; deployment necessity unverified | Needs asset ownership decision |
| FRP-116 | Leaflet package and CDN CSS versions are inconsistent | Dependency / runtime compatibility | EXT-05, PUB-30-12 | P2 | Source-confirmed | Open |
| FRP-117 | Web app manifest retains the Create React App identity | Build / release identity | PUB-30-11 | P2 | Source-confirmed | Open; set the correct application identity and verify installed-app metadata |
| FRP-126 | Project/version metadata disagree across application release surfaces | Build / release metadata | PUB-30-15, BUILD-04 | P2 | Source-confirmed | Open; define one authoritative version and project identity source |
| FRP-127 | Build lifecycle hooks can mutate tracked version metadata more than once | Build reproducibility | PUB-30-16 | P2 | Source-confirmed | Open; generate immutable build metadata without modifying tracked source |
| FRP-118 | WhatsApp endpoint/key constants are stale or test-only and not classified | Integration / configuration | PUB-30-14 | Not individually normalized | Source-observed constants; active use unknown | Needs reachability/config check |

## Important non-merges and boundaries

- `FRP-027` is the same Map Finish failure path repeated by stages 05, 07, 24 and 37. It is one problem with four observations, not four defects.
- `FRP-034` is the same detail-vs-collection freshness problem seen in stages 06, 23 and 38.
- `FRP-014` (phone data crossing accounts) is distinct from `FRP-038` (general account-boundary Redux/order/modal state cleanup). One is persisted contact data; the other is in-memory account-scoped domain state.
- `FRP-032` (rating payload loses tips/comment) is distinct from `FRP-033` (modal closes before result); one is payload construction, the other is async UI lifecycle.
- `FRP-041` (local candidate fallback) is distinct from `FRP-042` (different components resolve selected driver differently) and `FRP-043` (storage lifetime/scope).
- `FRP-052` (shared FSM token in bundle), `FRP-053` (WebSocket query token), `FRP-054` (auth object logging) and `FRP-051` (localStorage token persistence) are separate exposure mechanisms.
- `FRP-056` (HTML sink) and `FRP-057` (remote executable tenant JS) are related trust-boundary risks but have different sinks and remediation.
- `FRP-064` (boarding PIN authority) and `FRP-065` (Offer mode classification) are backend contract problems, not frontend-only defects.
- `FRP-066…072` are separate pricing problems; the stage-33 P0 gate does not mean each individual pricing observation has independently been assigned P0.
- `FRP-090…094` separate frontend GPS acquisition/transmission behavior from backend location persistence/dispatch evidence.
- `FRP-101…103` separate vulnerable package versions, missing CI advisory gate and supply-chain governance metadata.

## Deferred normalization decisions

1. Confirm whether `FRP-006` should split by route/geocoding provider and whether all listed provider observations are active in the Morocco deployment.
2. Confirm intended product semantics for `FRP-016`, `FRP-017`, `FRP-023`, `FRP-029`, `FRP-045`, `FRP-050` and `FRP-108`.
3. Revisit problem boundaries after backend operation contracts are available; do not assign backend IDs yet.
4. Convert every candidate's evidence state, user operation, impact, cause, dependency and remediation into the final schema in the next classification pass.
5. Link fix tasks only after problem boundaries are approved. A task may close multiple problems; one problem may require multiple tasks.
