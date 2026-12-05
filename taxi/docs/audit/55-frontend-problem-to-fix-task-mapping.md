# Stage 55 — mapping frontend problems to remediation tasks

## 1. Scope and baseline

- Repository: `Guseyn9/taxi`
- Branch: `audit/frontend-inventory`
- Starting HEAD: `6c61cb35a01ba1d2315a2f2ee484814fec3d389c`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Inputs: `FRONTEND-PROBLEM-REGISTER.md`, `FRONTEND-PROBLEM-ATTRIBUTES.md`, `FRONTEND-OBSERVATION-MAP.md`, `FRONTEND-CLOSURE-MATRIX.md`, stages 01–54 and the Stage 54 boundary decisions.
- Purpose: create a traceable proposed remediation backlog from active Problem IDs. This is planning/classification, not implementation authorization.
- No application source, tests, manifests, lockfiles, CI workflows or deployment files are changed. No tests/build are run.

## 2. Rules for task decomposition

1. A task groups Problem IDs only when the proposed correction, owner and acceptance evidence are materially shared.
2. A task may have multiple independently testable subchecks; grouping does not permit a partial pass to close every linked ID.
3. Product/API decisions, external controls and evidence gaps are represented as decision/evidence tasks, not as frontend implementation defects.
4. Backend-dependent outcomes remain explicitly blocked until a versioned backend contract or controlled runtime readback exists.
5. FRP-101 and FRP-103 are historical aliases/groupings and receive no remediation task. Their active child records are mapped instead.
6. No priority is changed. Task sequencing below is dependency-oriented, not a new severity ranking.
7. Task IDs are stable within this proposed backlog. They do not replace FRP IDs.

## 3. Proposed task map

### A. API boundary, forms and input correctness

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T001 | Correct shared FormData serialization of falsy values | FRP-001 | Endpoint payload contract | Regression matrix proves that 0, false and empty values are preserved or omitted only where the endpoint contract explicitly requires it; existing payloads remain compatible. |
| FE-T002 | Correct coordinate presence and numeric validation across all observed call sites | FRP-008 | Browser/unit regression tests | Zero latitude/longitude are accepted; NaN, Infinity, null, undefined and malformed values are rejected; every call site listed in source observations is covered. |
| FE-T003 | Repair JSONForm schema lifecycle, control validation and default merging | FRP-009, FRP-010, FRP-013 | Form library behavior; schema fixtures | Updated schema is used after prop/config changes; checkbox/file changes trigger the intended validation; partial config preserves declared defaults and does not inject undefined values. |
| FE-T004 | Make passenger resolver fallback explicit and safe | FRP-011 | Product rules for availability/class fallback | Missing availability/class is not silently represented as a confirmed valid choice; positive and negative fallback cases are tested. |
| FE-T005 | Keep location text and selected coordinates consistent | FRP-012 | Geocoding/component contract | Editing address text invalidates or re-resolves stale coordinates; displayed address and submitted coordinate pair are demonstrably associated. |
| FE-T006 | Resolve driver registration requirements and field semantics | FRP-015, FRP-016, FRP-017 | Product/backend registration contract; tenant requirement map | Approved field mapping and approval lifecycle are documented; selector options match the accepted document-type domain; pre-approval vehicle payload behavior is explicitly accepted or corrected and tested. |
| FE-T007 | Make driver profile save and document upload outcomes reliable | FRP-018, FRP-019 | Backend multi-request semantics and upload response contract | Partial failure is surfaced with a recoverable state; success is reported only when required IDs/updates are confirmed; retry does not duplicate or corrupt profile data. |
| FE-T036 | Enforce secure transport for location notification endpoints | FRP-004 | Actual endpoint URL, host and TLS availability | No credential or location payload is sent over plaintext HTTP; production endpoint uses the approved HTTPS origin; redirects, certificate failures and fallback behavior are tested. |
| FE-T037 | Constrain trip retrieval by the requested trip type and identity | FRP-005 | Canonical trip query contract | Request filters are passed and validated; returned records are checked against the requested trip type/identity; unrelated trips cannot enter the caller's state; tests cover empty and mixed responses. |

### B. Driver actions, order lifecycle and command reliability

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T008 | Validate and normalize driver offer/voting actions and their retry payloads | FRP-020, FRP-021, FRP-022 | Canonical offer/voting API contract | Invalid price is blocked; initial and retry requests use the same validated payload builder; browser-local state is visibly distinguished from server-confirmed state. |
| FE-T009 | Decide and implement decline semantics for client-selected offers | FRP-023 | Product/backend decision | Written decision defines whether decline is server mutation, local dismissal or another action; UI and API behavior match it; no local hide is presented as server rejection. |
| FE-T010 | Unify lifecycle action handling across Driver and Passenger surfaces | FRP-024, FRP-026, FRP-027, FRP-030, FRP-031, FRP-033, FRP-073, FRP-076 | Versioned lifecycle/state-transition contract | Each supported surface handles pending/success/failure consistently; navigation and modal closure follow confirmed outcomes; no failed mutation is presented as completed; Arrived→Started and Finish preconditions are explicit. |
| FE-T011 | Establish shared mutation locking and terminal-command concurrency behavior | FRP-119 | Backend idempotency/concurrency contract | Concurrent UI entry points cannot issue accidental duplicate commands; backend idempotency is independently verified; tests cover duplicate, simultaneous and late responses. |
| FE-T012 | Preserve FSM command identity and make timeout/retry recovery unambiguous | FRP-078, FRP-079, FRP-080, FRP-081, FRP-082 | FSM command/status contract | Retry reuses the original command/idempotency identity; POST has a bounded deadline; 404 semantics are contractually defined; polling uses bounded backoff/jitter; timeout triggers status/order reconciliation, not an assumed cancellation. |
| FE-T013 | Define polling failure, stale-state and recovery behavior | FRP-035, FRP-036, FRP-037, FRP-083, FRP-084 | Runtime transport behavior; cross-role acceptance environment | Failed reads/mutations cannot leave a watcher permanently stalled; stale state is signaled; retry cadence is bounded/backed off; Passenger/Driver refresh behavior is tested in the deployed mode. |
| FE-T014 | Model order-creation follow-up confirmation as partial success | FRP-120 | Voting confirmation authority and order readback contract | Order creation and follow-up confirmation have separate outcomes; failed confirmation is observable and recoverable without falsely claiming that the already-created order was rolled back. |
| FE-T038 | Define rating payload, submission lifecycle and durable result evidence | FRP-032, FRP-046 | Rating API schema; idempotency/retry/readback contract | Tips/comment are included only according to the approved API schema; modal state reflects pending/success/failure; retries are safe; durable readback or explicit evidence limitation is documented; no duplicate submission is inferred without proof. |
| FE-T039 | Define concurrent MessageModal message handling | FRP-077 | Product decision on whether concurrent messages are valid | If concurrency is valid, messages are queued/serialized without loss; if not, duplicate opens are suppressed by an explicit policy; tests cover overlapping triggers and dismissal. |

### C. Order state, account isolation, vehicle and location

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T015 | Reconcile order detail/collection projections and selected-order resolution | FRP-034, FRP-041, FRP-042 | Canonical order freshness/assignment contract | Newer authoritative data cannot be overwritten by stale detail data; local candidate choice is never represented as confirmed assignment without server readback; all selection surfaces resolve the same state. |
| FE-T016 | Scope and clean candidate, rejected-choice, ETA and simulation state | FRP-040, FRP-043 | Product retention/expiry rules | State is scoped to the correct user/tenant/order, has explicit TTL, and is cleared on terminal transition, logout/account switch and tenant change; simulation data cannot leak into real order state. |
| FE-T017 | Define account-boundary reset and reload recovery | FRP-014, FRP-038, FRP-039 | Product recovery policy; browser regression tests | Account switch/logout resets user-bound state regardless of remote logout success; phone and order context do not cross accounts; reload recovery follows an explicit approved policy. |
| FE-T018 | Reconcile driver vehicle selection, capacity and car-list updates | FRP-085, FRP-086, FRP-087, FRP-088, FRP-089 | Vehicle/profile contract | Primary/current vehicle semantics are explicit; list refresh follows create/update completion; capacity fallback is not silently fabricated; login/logout and profile refresh produce consistent active-vehicle state. |
| FE-T019 | Establish ordinary Driver GPS acquisition, freshness and recovery behavior | FRP-090, FRP-091, FRP-092, FRP-093 | Native/deployed runtime evidence; backend location contract | Confirm whether a non-emulator publisher exists in the shipped app; failed GPS reads cannot silently republish an expired fix; persisted coordinates have freshness rules; timestamp/accuracy semantics are explicit; emulator sampler is isolated. |

### D. Pricing, API contracts and product decisions

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T020 | Correct frontend fare calculation and currency display mechanics | FRP-067, FRP-068, FRP-069, FRP-070 | Versioned pricing contract and fixtures | Currency display follows the order currency; per-kilometer fallback uses its declared rate; customer-price gates are consistent; final-price input uses the correct field; deterministic tests cover boundary values. |
| FE-T021 | Resolve price authority, rounding, truncation and quote lifecycle contract | FRP-066, FRP-071, FRP-072 | Morocco tenant configuration; backend settlement/quote readback | MAD and rounding rules are confirmed on the intended tenant; frontend amount is reconciled to server settlement; quote expiry/immutability is documented and tested. No frontend-only change can close backend settlement uncertainty. |
| FE-T022 | Define API response-envelope classification and direct-mutation exceptions | FRP-044, FRP-074, FRP-075 | Endpoint-specific response contract | A shared classifier distinguishes transport success, envelope/business success and endpoint-specific result; HTTP 200 business errors are not accepted as success; direct mutation exceptions are inventoried and tested. |
| FE-T023 | Resolve passenger action, history, Chat and SOS product/API boundaries | FRP-045, FRP-047, FRP-048, FRP-049, FRP-050 | Product decisions; backend/realtime owner | Each advertised action is classified as dispatched, metadata-only, unsupported or deferred; history requirement is decided; Chat transport/authorization and SOS incident semantics are explicitly accepted. |
| FE-T024 | Verify route/geocoding provider selection and integration behavior | FRP-002, FRP-006, FRP-094, FRP-118 | Actual Morocco pilot tenant/build/provider configuration; backend dispatch evidence | Pin the active provider chain and feature flags; establish mock/live routing behavior; stale WhatsApp constants are classified by reachability; backend location persistence/expiry/dispatch is deferred to backend/integration evidence. |

### E. Security, privacy, uploads and test-control isolation

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T025 | Remove or constrain browser-exposed credentials and sensitive authentication logging | FRP-007, FRP-051, FRP-052, FRP-053, FRP-054 | Credential rotation; backend user-scoped authorization; deployed bundle inspection | Exposed keys/tokens are rotated or revoked; privileged shared browser credentials are removed; user tokens are not placed in URL query strings or logs; actual emitted bundle and requests are inspected. |
| FE-T026 | Establish frontend route guards without confusing them with server authorization | FRP-028, FRP-055 | Backend authorization contract | Unauthenticated/wrong-role UI routes are gated; negative backend tests independently prove that UI bypass cannot authorize protected operations. |
| FE-T027 | Close HTML, executable configuration and external-navigation trust boundaries | FRP-056, FRP-057, FRP-059 | Tenant publishing permissions; configuration schema decision | Tenant configuration is non-executable or strictly allowlisted; labels are text-only or narrowly sanitized; support destinations allow only approved schemes and use opener isolation; hostile-input tests pass. |
| FE-T028 | Replace browser eval pricing formula with a restricted expression evaluator | FRP-058 | Supported formula grammar and compatibility fixtures | No JavaScript eval/function constructor remains on the pricing path; parser supports only the approved arithmetic grammar; hostile expressions are rejected; all formula consumers use the safe evaluator. |
| FE-T029 | Make URL parsing fault-tolerant and diagnostic exports privacy-safe | FRP-060, FRP-061, FRP-062 | OAuth/referral behavior contract; diagnostic export policy | Remove redundant decoding; malformed values cannot cancel root/domain sagas or throw in effects; tests cover percent escapes, Unicode and plus signs; exports redact query credentials while retaining useful diagnostics. |
| FE-T030 | Harden registration, avatar and Sandbox upload/import boundaries | FRP-095, FRP-096, FRP-097, FRP-098, FRP-099, FRP-100, FRP-128 | Backend MIME/content/size limits and storage ACLs | Validate every selected file; enforce size/count/type/dimension limits; verify private ACL semantics; validate response shape; revoke object URLs; bound Sandbox JSON size/depth/schema; test spoofed and malformed content server-side. |
| FE-T031 | Isolate emulator controls and guarantee backend cleanup | FRP-063, FRP-111, FRP-112, FRP-136, FRP-137, FRP-138 | Production build/deployment evidence; backend authorization and session/lease API | Emulator controls are excluded from production or protected by server-issued environment-scoped authorization; Check is read-only; Stop/crash/network loss leaves controlled drivers offline by verified readback/lease expiry; URL/localStorage flags grant no authority. |
| FE-T032 | Inspect CI artifacts and close public repository/environment exposure | FRP-102, FRP-113, FRP-114, FRP-125 | CI artifact inventory/access policy; repository history scan | Dependency advisory gate is defined; retained traces are inspected and sanitized; access/retention are verified; public output uses an allowlist; environment files are ignored and history is scanned without printing secrets. |

### F. Dependencies, deployment, build and release hygiene

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T033 | Remediate dependency advisory matches and establish dependency governance | FRP-121, FRP-122, FRP-123, FRP-124, FRP-129, FRP-130, FRP-131, FRP-132, FRP-133, FRP-134, FRP-135 | Current advisory database; full resolved dependency tree; local fork ownership | Refresh advisory status; upgrade/patch all affected resolved copies; test actual consumers; establish vendored provenance, alternate-manifest usage, install-script policy and complete license inventory. FRP-101 remains alias only. |
| FE-T034 | Verify deployment configuration and browser-delivery controls | FRP-104, FRP-105, FRP-106, FRP-107, FRP-108, FRP-109, FRP-110 | Actual pilot URL/CDN/host; build artifact | Inspect effective minification, CORS and security/cache headers; inspect public output; test service-worker behavior and analytics monkey-patching side effects against the deployed artifact. |
| FE-T035 | Reconcile release identity, build reproducibility and public assets | FRP-115, FRP-116, FRP-117, FRP-126, FRP-127, FRP-139, FRP-140 | Release owner; complete runtime/external asset reference check; supported Node version | Establish authoritative app identity/version; remove tracked-source mutation from build lifecycle; align Leaflet versions; prove asset references before removal; align Node documentation with package engines; verify installed-app metadata and emitted artifacts. |


### G. Explicit lifecycle and cross-layer acceptance tasks

| Task ID | Proposed task | Problem IDs | Dependencies | Acceptance criteria |
|---|---|---|---|---|
| FE-T040 | Remove or explicitly isolate synthetic Voting arrival/code-confirmation success | FRP-003 | Frontend command path; backend PIN authority contract | Frontend cannot report arrival/boarding success from a stub or synthetic response; the real request/result is surfaced; backend PIN authority remains a separate gate under FE-T043. |
| FE-T041 | Enforce waiting-time action range at the driver action boundary | FRP-025 | Approved waiting-time range and backend validation contract | Frontend validates the approved range and displays a clear rejection; boundary values are tested; server-side enforcement is independently verified and not inferred from the UI. |
| FE-T042 | Define and implement the accepted multi-stop completion contract | FRP-029 | Product and backend lifecycle decision | A versioned decision defines multi-stop completion/preconditions and the accepted server transition; each supported frontend surface follows it; contract tests cover intermediate and final stops. |
| FE-T043 | Verify authoritative boarding PIN validation and reject incorrect well-formed PINs | FRP-064 | Backend authorization contract; controlled live/backend negative test | Backend rejects incorrect but well-formed PINs and accepts only the order-bound valid PIN; record backend version, fixture and readback. Frontend shape validation is not closure evidence. |
| FE-T044 | Define and enforce a canonical backend offer/order-mode field | FRP-065 | Versioned API contract; live-tenant readback | One canonical field and enum are documented; frontend classification uses that field; tenant readback and compatibility tests prove the same mode is interpreted consistently. |

## 4. Cross-layer items that are not frontend-only remediation

The following IDs must remain explicitly blocked/deferred until the named external evidence exists:

| Problem IDs | Required evidence before closure |
|---|---|
| FRP-003, FRP-028, FRP-064 | Backend boarding/authorization contract and negative readback proving a malformed or incorrect well-formed PIN cannot authorize boarding; frontend stub removal/isolation is a separate frontend subtask. |
| FRP-006, FRP-002, FRP-024, FRP-025 | Actual pilot provider/tenant configuration or server-side lifecycle validation where applicable. |
| FRP-017, FRP-023, FRP-029, FRP-045, FRP-047, FRP-049, FRP-050 | Explicit product/API decision; do not infer intended behavior from current UI implementation. |
| FRP-028, FRP-052, FRP-055, FRP-063, FRP-064, FRP-065 | Server-side authorization and canonical order-mode evidence; frontend controls are not an authorization boundary. |
| FRP-066, FRP-071, FRP-072 | Actual Morocco tenant currency/configuration and backend quote/settlement readback. |
| FRP-090, FRP-092, FRP-094 | Shipped native/runtime GPS publisher and backend location persistence, freshness, identity binding and dispatch evidence. |
| FRP-097, FRP-128 | Backend storage ACL, MIME/content inspection and decode/re-encode evidence. |
| FRP-105, FRP-106, FRP-110, FRP-112, FRP-115, FRP-136, FRP-138 | Actual production artifact/host and controlled backend readback. |
| FRP-113 | Complete retained artifact inventory, sanitized trace inspection, access permissions and retention policy. |

This table is a dependency guard, not a declaration that all listed items are equally severe.

## 5. Alias and coverage reconciliation

- Active Problem IDs are mapped in FE-T001…FE-T044.
- FRP-101 is a historical composite alias for FRP-129…FRP-135; it is not an additional remediation item.
- FRP-103 is a superseded supply-chain grouping; its observations are represented by FRP-121…FRP-124 and it is not an additional remediation item.
- No FRP ID is renumbered, deleted or silently marked fixed.
- Every active ID from FRP-001 through FRP-140, including inserted IDs FRP-119…FRP-140, appears in the task map or in the explicit alias disposition above.
- Task grouping does not change original priorities or evidence grades.

## 6. Recommended execution order

1. **Contract/decision prerequisites:** FE-T009, FE-T021, FE-T023, FE-T024 and the external evidence gates in section 4. Resolve the intended behavior before coding.
2. **Pilot-critical security and authorization boundaries:** FE-T025, FE-T026, FE-T027, FE-T028, FE-T031, with backend owners for the cross-layer controls.
3. **Core order correctness:** FE-T008, FE-T010, FE-T011, FE-T012, FE-T014, FE-T015, FE-T022.
4. **Session, GPS and pricing correctness:** FE-T017, FE-T019, FE-T020, FE-T021.
5. **Forms, uploads and profile correctness:** FE-T003…FE-T007, FE-T030.
6. **Reliability, observability and release hardening:** FE-T013, FE-T016, FE-T018, FE-T029, FE-T032…FE-T035.

This is a dependency order, not a revised priority assignment. P0/P1 gates already recorded in the register remain unchanged.

## 7. Limitations and next stage

- The mapping is based on existing source reports and normalized records; no fresh source-code trace was performed for each proposed task.
- No implementation estimate is made. Several tasks require product decisions or backend/deployment evidence before their implementation scope can be estimated responsibly.
- Task grouping is provisional until implementation owners validate shared code ownership and test boundaries.
- No remediation branch or PR is created by this stage.

**Stage 56 result:** see [56-frontend-task-coverage-and-boundary-validation.md](./56-frontend-task-coverage-and-boundary-validation.md). It validates 138/138 active FRP IDs against the crosswalk and task map, adds the five omitted assignments FE-T040…FE-T044, and records source-report/priority traceability and work-package split requirements.
