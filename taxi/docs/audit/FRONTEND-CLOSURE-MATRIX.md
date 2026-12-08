# Frontend audit — consolidated closure matrix

## Baseline

- Application source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- Audit documentation branch: `audit/frontend-inventory`.
- Scope: frontend only; documentation stages 01–50. Backend authorization, tenant write permissions, deployed configuration and cross-layer behavior remain separate evidence tracks.
- No application source has been changed by the audit branch. Documentation of a finding is not remediation.

**Status:** OPEN — P1 = pilot-critical; OPEN — P2 = hardening; EVIDENCE GAP = required execution/production proof missing; DEFERRED = backend/integration track; DOCUMENTED = source trace recorded, not fixed.

## A. Security and browser trust boundaries

| Stage | Finding | Required closure evidence | Status |
|---|---|---|---|
| 01–10 | Foundational inventory, API register, Passenger/Driver forms and flows, Redux/Saga ownership, Platform Interface/FSM adapters, runtime/build integrations, test/pilot gates and 68-entry QA registry reconciliation. These are baseline mapping stages, not individual defect-free certifications. | Reconcile each inventory claim against the pinned source baseline; complete the pending driver-form, runtime, test and QA evidence listed in the stage reports. | DOCUMENTED; residual evidence gaps remain |
| Stage | Finding | Required closure evidence | Status |
|---|---|---|---|
| 26 | Token persistence, public build variables, auth logging, WebSocket token transport and route guards reviewed. | Remove/redact credential logs; inspect emitted bundle and actual WebSocket requests; prove server authorization and route guards. | OPEN P1/P2; backend/deployment evidence deferred |
| 27 | Upload validation/limits and Sandbox import boundaries incomplete; backend storage ACLs unknown. | Enforce client limits and safe previews; server-side content validation, private-file ACL and download tests; bounded imports. | OPEN P1/P2; ACLs deferred |
| 28 | Lockfile contains packages in published advisory ranges; reachability not fully established. | Upgrade/pin safe versions, regenerate lockfile, run current dependency audit and build/tests. | OPEN P1/P2 |
| 29–30 | Production headers/CORS/cache/minification and public artifacts/emulator/CI traces need deployment verification; tracked emulator material identified. | Rotate exposed credentials; inspect public artifacts/traces; verify headers, bundle, source maps and production exclusion of test controls. | OPEN P1 + EVIDENCE GAP |
| 44 | API-returned pricing formula reaches browser `eval()`. | Remove `eval`; use constrained arithmetic parser; reject hostile syntax; test all consumers. | OPEN P1 |
| 45 | Startup tenant selector loads remote executable JS; tenant schema/translations reach `dangerouslySetInnerHTML`; Sandbox parses imported HTML. | Replace with validated JSON or strict allowlist; text-only/sanitized labels; remove/protect Sandbox; hostile-input tests. | OPEN P1/P2 |
| 46 | Tenant support value reaches `window.open(..., '_blank')` without scheme allowlist or explicit opener isolation. | Typed URL/email; allow only required schemes/origins; `noopener,noreferrer`; hostile URL and opener tests; verify tenant permissions. | OPEN P2, conditional on config trust |
| 47 | Double-decoding query values can throw in startup Saga tree and cancel sibling watchers. | Remove redundant decode; isolate URL parsing; malformed-input and root-Saga resilience tests. | OPEN P1 pending runtime regression |
| 48 | URL/localStorage emulator flag disables strict Driver empty-order gate and enables backend polling. | Exclude from production or require scoped server capability; clear on account/tenant switch; inspect production bundle and run backend negative tests. | OPEN P1 if production-reachable; otherwise P2 |
| 49 | Debug exports serialize raw `href` and `search`; query credentials are not redacted inside strings. | Redact/remove query values; clear OAuth callback credential from history; sentinel-secret tests for interface/flow/all exports. | OPEN P2, conditional on export/share |

## B. Functional behavior and state consistency

| Stages | Consolidated findings | Required closure evidence | Status |
|---|---|---|---|
| 11–20 | Passenger action/Legacy contract gaps; separate Chat WebSocket; SOS semantics; rating payload/error/readback gaps; candidate fallback and order-history/recovery inconsistencies. | Versioned action contract; positive/negative/retry tests for every mutation; rating persistence/readback; candidate and reload recovery tests. | DOCUMENTED; OPEN test/contract gates |
| 21–23, 39 | Session teardown and persisted personal state; stale order projections; incomplete cross-role and same-browser account-isolation proof. | Two-account same-browser tests; logout/login teardown; reload/reconnect and two-context Passenger↔Driver synchronization tests. | OPEN P1 |
| 24–25, 35, 38 | Terminal action inconsistency, suppressed/unhandled errors, business-error envelope mismatch, polling stalls and ambiguous timeout/retry behavior. | Idempotent command contract; stable command IDs; bounded requests; error/readback/reconciliation; concurrent terminal-command tests. | OPEN P1; backend contract deferred |
| 32 | Boarding PIN frontend shape checks do not prove identity; prior live evidence reports incorrect PIN acceptance; Offer classification inconsistent. | Backend negative/replay/cross-order PIN tests; canonical Offer field and tenant-backed regression. | DEFERRED backend/integration; P0 pilot blocker |
| 33 | Currency defaults and fare fallback/flag issues; settlement/quote authority unknown. | Correct frontend calculations; MAD units/rounding contract; tenant values and server quote/settlement verification. | OPEN frontend + DEFERRED backend; P0 pilot gate |
| 34, 36 | Standard/Voting/Offer transport ownership differs; direct API mutation paths bypass gateway. | Per-operation Legacy/FSM matrix; supported pilot scope; mutation and transition contract tests. | DOCUMENTED; integration deferred |
| 37 | UI can navigate/close as if successful before backend action is confirmed. | Failure/retry/reconciliation tests for each affected action. | OPEN P1/P2 |
| 40 | Primary/driven car mismatch, car-cache and capacity reconciliation gaps. | Multi-car, malformed-capacity and profile reconciliation tests. | OPEN P2 |
| 41–42 | GPS stale-fix reuse; no ordinary non-emulator Driver publisher visible; timestamp/accuracy absent from location payload; backend freshness/dispatch unavailable. | Reject stale fixes; physical-device GPS recovery; backend persistence/expiry/identity/dispatch tests. | OPEN frontend + DEFERRED backend |
| 43 | Test coverage inventory reconciled; test existence is not execution. | Execute identified tests and add missing polling/session/GPS coverage. | DOCUMENTED; EVIDENCE GAP |

## C. Test and deployment evidence

| Gate | Current evidence | Closure requirement | Status |
|---|---|---|---|
| 31 | Revalidated pinned source baseline and inspected historical Playwright run #178 (19 passed, two flaky retries); current Jest, TypeScript and build were not executed because a clean checkout was unavailable. | Obtain a clean checkout and run all three against one exact SHA; retain raw logs, versions and exit codes. | EVIDENCE GAP |
| Jest/unit | Historical results exist; current baseline rerun was blocked by checkout/network. | Fresh run tied to exact SHA, environment versions, raw logs and exit code. | EVIDENCE GAP |
| TypeScript/build | Current baseline rerun not executed. | Fresh typecheck and production build; inspect emitted bundle and public assets. | EVIDENCE GAP |
| Playwright | Historical run #175: 21 passed; run #178: 19 passed with two flaky retries. | No-retry stability run, full artifact/trace review and explicit frontend/backend/tenant versions. | EVIDENCE GAP; flaky cases open |
| Stages 44–50 tests | No tests executed during these source-review stages. | Hostile formula/config/HTML/support URL/query/Saga/emulator/export-redaction tests. | OPEN |
| Morocco pilot acceptance | No production tenant, physical-device or effective-header verification in this track. | Deployment manifest; MAD tariff and PETIT/GRAND rules; device/network/GPS checks; rollback proof. | DEFERRED deployment/integration |

## D. Documentation completeness

| Stage | Result | Limitation |
|---|---|---|
| 50 | All 49 prior numbered report files (01–49) and their README references were verified in the audit folder; README ordering and closure-matrix coverage gaps were reconciled. | This verifies documentation integrity only. It is not a fresh source audit, test run, security validation or deployment check. | DOCUMENTATION CHECK COMPLETE ONLY |

## D. Closure decision

The frontend audit is **not closed**. Stages 1–50 are documentation/source-review stages, not 50 successful test stages.

1. **P0 pilot blockers:** stage 32 boarding-code authority and Offer classification; stage 33 canonical pricing/currency; production credential/test-control gating from stages 26/30/48; real tenant and device acceptance.
2. **P1 frontend gates:** stage 44 `eval`; stage 45 executable tenant config/HTML sinks; stage 47 startup Saga cancellation; relevant upload/public-surface findings; account isolation and terminal lifecycle/error recovery.
3. **P2 hardening:** stage 46 support URL validation/opener isolation; stage 49 diagnostic query redaction; dependency/delivery hardening; phone-number normalization.
4. **Evidence gates:** fresh Jest, TypeScript, build and stable Playwright; regression tests for stages 44–49; production header/bundle and physical-device checks.
5. **Deferred tracks:** backend authorization, auth-hash expiry/replay, tenant publishing permissions, location persistence/expiry, fare settlement, lifecycle idempotency and cross-role integration are not closed by frontend source review.

**Closure rule:** close a frontend finding only when a named code commit contains the remediation and the required regression test passes. Track backend and integration dependencies separately. Frontend UI behavior is not proof of server authorization or state correctness. Stage 50 closes only documentation consistency. This matrix is not a pilot go/no-go approval.


## E. Track 1 source-revalidation addenda (pinned frontend baseline)

The following source revalidations were performed after the original Stage 01–50 closure matrix. They update the evidence status below without changing the pinned application baseline or claiming remediation.

| FRP | Revalidation result | Current closure status |
|---|---|---|
| 104–110 | Browser delivery configuration rechecked. Analytics guard behavior and service-worker deletion scope confirmed; production reachability and effective headers remain unverified. | OPEN / deployment evidence gap |
| 113 | Partial mitigation found: setup trace/media disabled, setup page-snapshot attachment stripped, and known token-bearing passenger-driver-flow trace disabled. Other projects still retain failure traces; artifacts uploaded for seven days. | OPEN; inspect remaining traces, sanitization and access |
| 114 | Public-folder build copy and internal reports/development files reconfirmed. | OPEN; inspect generated/deployed artifact and enforce allowlist |
| 115 | Agadir JSON graph is loaded by the route path; OSM loader exists but call-site and external consumer absence are not fully proven. | OPEN; performance and OSM consumer check |
| 116–118 | Leaflet package/CDN CSS version skew, generic manifest identity and stale WhatsApp constants reconfirmed. No active WhatsApp request path established. | OPEN; separate hygiene/configuration items |
| 125 | General .env ignore rule absent; no .env or .env.* file found in the pinned Git tree. | OPEN preventive-control gap; no current tracked env file established |
| 126–127 | App/version metadata conflicts and tracked version timestamp mutation reconfirmed. | OPEN; authoritative metadata and clean-build evidence needed |
| 139 | Custom UI CSS and empty JS stub exist; full repository/external consumer check remains incomplete. | OPEN candidate; do not remove before reference check |
| 140 | Public setup README says Node up to 14; package engine declares Node 24.x. | OPEN documentation mismatch |

Detailed evidence: [Track 1 public artifacts, CI traces and release metadata revalidation](./FRONTEND-TRACK1-PUBLIC-ARTIFACTS-CI-AND-METADATA-REVALIDATION.md) and [Track 1 browser delivery revalidation](./FRONTEND-TRACK1-BROWSER-DELIVERY-SOURCE-REVALIDATION.md).

These are source-revalidation results, not fixes. No FRP IDs were added, removed or renumbered; no priority was changed; no application source, CI or deployment configuration was modified. Effective production headers, deployed bundle contents, secret rotation and CI artifact access remain external evidence gates.


## F. Additional Track 1 source-revalidation reports

The following reports supplement the numbered stages and existing matrix rows. They refine source evidence without changing FRP identities, priorities or application code.

| Report | Existing findings covered | Consolidated status |
|---|---|---|
| [P0/P1 source revalidation](./FRONTEND-TRACK1-P0-P1-SOURCE-REVALIDATION.md) | FRP-007, 052, 054, 111, 112, 136–138 | Browser-source credential and emulator mechanisms remain open. Production bundle inclusion, credential validity/rotation, backend target restrictions and server cleanup/readback require external evidence. |
| [Location and boarding source revalidation](./FRONTEND-TRACK1-LOCATION-AND-BOARDING-SOURCE-REVALIDATION.md) | FRP-003, 064, 090–092 | Web-client GPS publisher path and local stale-position behavior remain frontend findings; boarding authority is not established by local format checks or the legacy confirmation stub. Native/deployed publisher and server-side PIN validation remain external gates. |
| [Upload, account-scope and recovery revalidation](./FRONTEND-TRACK1-UPLOAD-ACCOUNT-AND-RECOVERY-REVALIDATION.md) | FRP-097 and related registration/profile/logout recovery observations | Frontend upload/retry/cleanup paths are source-confirmed; file ACL, cross-account authorization, server cleanup and token revocation remain backend evidence gaps. |
| [Security source revalidation](./FRONTEND-TRACK1-SECURITY-SOURCE-REVALIDATION.md) | Stages 44–45 and Sandbox | Pricing `eval`, tenant/config and HTML trust-boundary source paths remain open. No exploitability or tenant publisher authority is inferred. |
| [Test-coverage reconciliation](./FRONTEND-TRACK1-TEST-COVERAGE-RECONCILIATION.md) | Stages 15, 16, 43–45 | Selected coverage statements reconciled against the pinned source tree; A2 execution now passes on the pinned SHA, but test presence/execution does not close the feature-level gaps listed in the A5 matrix. |
| [Playwright artifact privacy/retention review](./FRONTEND-TRACK1-PLAYWRIGHT-ARTIFACT-RETENTION-REVIEW.md) | Work package A4; pinned Playwright config and E2E run #178 | Source config and historical logs reviewed; token-bearing traces are explicitly acknowledged for scenario projects other than TEST-E2E-009. Run #178's 7-day artifact has expired, so binary trace/report review and ACL verification remain open. |
| [A5 test-gap matrix](./FRONTEND-TRACK1-A5-TEST-GAP-MATRIX.md) | Work package A5; pinned 51-file Jest and 12-spec Playwright inventory | Eight target areas mapped to existing tests and missing assertions. Identification complete; new test implementation and execution remain open and belong on an approved implementation branch. |

## G. Current execution-evidence checkpoint — 2026-12-06

- Pinned `main` remains `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`. The isolated audit workflow checks out that exact SHA into a separate workspace; it does not test the documentation commits on the audit branch.
- The pinned package requires Node `24.x`, defines Jest and production-build scripts, and has no `typecheck` script. The build lifecycle writes tracked `src/version.json`; the local file dependency `./lib/react-dev-utils` also contains tracked nested `node_modules` files that were changed by `npm ci` in the disposable runner.
- The Vercel status context on the audit documentation HEAD remains a separate deployment status only. Vercel build logs, deployed bundle and effective response headers have not been independently inspected.
- **A1 complete:** pinned `main` SHA verified. **A2 complete:** exact-SHA Actions run #5 reports Jest 51/51 suites and 412/412 tests passed, `tsc --noEmit` exit 0, and the Vercel-configured production build exit 0 on Node `v24.22.3`. Raw logs, 495 build-file hashes, generated build tree and working-tree side effects are retained in artifact `audit-a2-pinned-47634795785-1`.
- **A3–A6 remain open with partial progress:** A3 authorization for the documented shared `gruzvill` test-account scope is recorded, as are the API base URL and account-role slots; the backend deployment version is still unknown and no E2E run has started. A4 source/config and run #178 logs are reviewed, but its 7-day artifact expired before binary inspection; A5 gap identification is complete, while implementation/execution remains open; A6 no-retry stability is not claimed. See [A3 readiness checkpoint](./FRONTEND-TRACK1-A3-TENANT-AND-RUN-READINESS.md). Shared live-backend E2E workflows were not triggered.

Detailed record: [FRONTEND-TRACK1-CURRENT-BASELINE-AND-EXECUTION-EVIDENCE.md](./FRONTEND-TRACK1-CURRENT-BASELINE-AND-EXECUTION-EVIDENCE.md#9-a2-completed--exact-pinned-source-execution-evidence-2026-12-06).



## H. A2 local execution attempt — 2026-12-06

A local execution attempt was made against the exact pinned source commit `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`. GitHub API access returned the commit and recursive source tree, but the execution container could not download the repository archive: DNS resolution for `codeload.github.com` failed (`curl: (6) Could not resolve host`). The container runtime is Node `v22.16.0`, while the pinned package declares `node 24.x`; npm is `10.9.2`. The full source checkout and dependencies were therefore unavailable.

| A2 check | Result | Evidence status |
|---|---|---|
| Jest/unit | NOT RUN | No local source checkout or installed project dependencies |
| TypeScript | NOT RUN | No local source checkout/dependencies; no dedicated `typecheck` script in package |
| Production build | NOT RUN | No local source checkout/dependencies; local Node version does not meet declared engine |

No command exit codes, test counts, build outputs or artifact hashes are claimed. No application files were changed and no shared-backend E2E workflow was triggered.

**This local attempt did not execute the checks; it was superseded by the successful exact-SHA GitHub Actions run recorded in section 9 of the execution checkpoint. A2 is now COMPLETE.** The local-container limitation remains a historical note only.


### Historical CI evidence found after the local attempt

GitHub Actions run #24 (`Frontend checks`, 2026-11-23) was inspected. It reports Jest 238/238 suites and 1402/1402 tests passed, TypeScript `tsc --noEmit` succeeded, and production build compiled successfully on Node `v24.22.3`. However, its jobs checked out merge SHA `6c7364c8ec836ca99e93d463cc906bc679b31c1f` from PR head `dd34a83ba07f651ba22c829309e0b65cd44cddd8`. That merge SHA is diverged from the pinned baseline (77 ahead, 20 behind). The `frontend-checks.yml` workflow is absent from the pinned baseline tree. These are useful historical results but **do not close A2 for the pinned baseline**. The workflow run has no downloadable artifacts; logs were read directly. Full comparison and job-level results are in section 7 of the linked execution checkpoint.


### Exact-SHA runner execution

The audit-only workflow `.github/workflows/audit-a2-pinned.yml` (workflow ID `442853665`) was added to `audit/frontend-inventory`. It was corrected to use the workspace path and then aligned to the exact production build command in `taxi/vercel.json`. Successful run #5: `47634795785`, job `146035324490`, source SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`. All three A2 checks passed; artifact `audit-a2-pinned-47634795785-1` retains logs, exit codes, build tree and hashes. **A2 COMPLETE.** Full details are in section 9 of the execution checkpoint.


## I. Stage 58 ownership and source-location verification — 2026-12-08

Stage 58 evidence pass is complete. No CODEOWNERS/ownership manifest or implementation-team roster was found, so named owners remain unassigned. All 84 child-ticket source mappings and test-path dispositions are reconciled into the Stage 57 register and this matrix. No new tests were executed; exact-SHA A2 evidence remains 51 suites / 412 tests passed. See [Stage 58 report](./58-frontend-owner-and-source-location-verification.md).


## J. Stage 59 — pilot admission and operational observability

The immediate objective is not to close every FRP before pilot. It is to identify hard blockers, conditional feature gates and residual risks that can be accepted only with an enforceable fallback and occurrence logging. Original FRP priorities are unchanged.

**Pilot scope decision (2026-12-08):** Standard, Voting and Offer are all in scope. Voting is critical to pilot success and is the principal current offline method used by the target audience for urban trips. The critical app-controlled flow ends at physical passenger pickup: create/search, visibility, candidate/driver selection, acceptance, confirmation and authoritative assignment must work before pickup. FRP-065 Offer classification and Voting pre-pickup confirmation/assignment are mandatory gates. FRP-003's synthetic Voting arrival/code-confirmation path and FRP-064 boarding-code authority are **PILOT + MONITOR**, not launch blockers, because code registration after pickup can be resolved verbally by passenger and driver. FRP-073 post-pickup lifecycle bookkeeping is also monitored unless it creates a safety, authorization, cross-order or data-isolation issue. Pilot settlement is cash-only by offline in-car meter or oral agreement at boarding; app fare calculation/display/settlement (FRP-066…072) is not a launch gate. Log residual failures and prioritize by observed impact and available resources.

See [Stage 59 — pilot readiness and observability](./59-pilot-readiness-and-observability.md) for:
- initial NO-GO and CONDITIONAL NO-GO gates for identity, boarding, lifecycle, location, fare, production credentials/emulator isolation, trust boundaries, uploads and deployment;
- features that may be disabled or operated with a verified fallback;
- S0–S3 severity and stop/continue response policy;
- the existing RAW/Flow/Decision/Interface logging capability, local-storage limits and manual export constraints;
- a minimum event contract and pilot review loop.

**Current decision:** no overall pilot approval is made. Final admission requires the pilot profile and authoritative backend, tenant, deployment and physical-device evidence. Existing frontend logs are local/manual and are not fleet-wide live monitoring.


## K. Pilot admission refinement — 2026-12-08

The product owner clarified the first-month business scope. This section supersedes broader Stage 59 security/privacy/identity admission language where inconsistent.

- The platform allocates demand to an available vehicle; it does not police the legal identity or driving-document compliance of the person at the wheel. Driver-person matching is not a pilot gate.
- Prompt vehicle allocation is the business objective; a particular named driver is generally not material to the passenger.
- Passenger personal-data exposure is not a standalone NO-GO criterion for this pilot. Record it as hygiene unless it concretely enables live order manipulation/service disruption or a mandatory legal launch condition is established.
- Commission and subscription are inactive for the first month and are excluded from pilot gates. Cash settlement remains outside the app. Offer terms remain critical only insofar as they affect pre-pickup vehicle selection.
- Security/authorization is NO-GO only for demonstrated or deployment-relevant paths that can corrupt/divert/false-confirm live pre-pickup orders, materially create fake demand or disrupt the live service, expose credentials capable of those actions, or create a concrete safety/mandatory legal launch issue.
- Generic identity, privacy, client route-guard, localStorage token-storage, upload/document, CI trace or public-artifact findings are not automatically NO-GO. Require a concrete pilot-relevant capability and consequence.
- Emulator/test controls are NO-GO only if they can mutate or disrupt the live pilot environment. A credential/key or artifact without that capability is not sufficient.

No original finding is deleted or marked technically fixed. Only its pilot admission disposition is narrowed. Stage 59 section 9 is the detailed controlling policy. No application source or tests were changed.

## L. First-order verification and fake-demand control — 2026-12-08

Fake demand is a pilot-critical business risk because it wastes driver time and undermines trust in the allocation model in all three enabled modes: Standard, Voting and Offer.

**Admission rule:** a new customer account's first order must remain unpublished and excluded from all driver-facing dispatch, Voting and Offer flows until the account phone number is confirmed by a one-time WhatsApp code. After successful verification, repeat orders do not require another code under normal conditions.

The backend must enforce the hold; frontend-only hiding is insufficient. Codes must expire, incorrect attempts and resends must be limited, and verification must be bound to the intended account and phone number. Never include OTP values in logs. A WhatsApp-verified number proves access to that number, not that all future demand is genuine; suspected fake orders from verified accounts remain reportable and reviewable by the pilot operator.

**Pilot disposition: NO-GO for exposing an unverified first order** in Standard, Voting or Offer. Required evidence includes negative API tests for bypass attempts, confirmation that all driver-facing feeds/candidate paths exclude the held order, correct release after verification, repeat-order behavior and OTP secrecy in logs.

This is a newly recorded pilot requirement, not a claim that code has been implemented or tested. No FRP priority or source finding is changed; no application/backend code or tests were changed.

## M. Service unavailability and maintenance mode — 2026-12-08

The pilot requires an operator-controlled temporary-unavailability notice for planned maintenance and emergency work.

**Admission rule:** both passenger and driver clients must show a clear service-paused notice and operator message. The state/message must be centrally controlled and changeable without a client release. While paused, new orders must not be created/published and drivers must not enter new-order selection/acceptance flows. Backend/API enforcement is required; a frontend-only splash is insufficient.

Maintenance mode must not silently cancel or corrupt already accepted assignments or strand active passengers/drivers. Preserve access to the current order and a defined contact/operational fallback. Planned notices should show the expected window when known; emergency notices must not invent a restoration time. Define safe behavior when a client cannot refresh the service state.

**Pilot disposition: NO-GO if the operator cannot stop new demand and notify both roles**, or if the pause corrupts active orders/trips. Test planned and emergency activation, both roles, backend rejection, recovery, stale/offline behavior and preservation of active orders.

Implementation and backend/client verification are pending; this entry does not assert that the feature exists. No source code or tests were changed.

## K.1 Client cache invalidation and stale-build protection

**Pilot gate:** verify the production update path prevents Passenger and Driver clients from silently continuing on obsolete or mixed-version application code after a release.

Coverage:
- HTML entry-point revalidation and effective browser/WebView/CDN cache headers;
- versioned/content-hashed static assets and atomic release consistency (no mixed HTML/assets);
- service worker/PWA update discovery, activation, precache replacement and offline/resume behavior, if applicable;
- already-open, suspended and resumed clients detecting obsolete builds;
- old bundle/resource retirement without destroying active-order/session data;
- interrupted deployment and rollback;
- client build ID compared with deployed frontend/backend versions, with a controlled reload/update or server-enforced block when versions are incompatible.

Test Passenger and Driver separately on the actual pilot channel and physical devices. Include cold/warm cache, update during an open session, resume, offline/online transition, interrupted update and rollback. Inspect effective headers, actual asset requests and service-worker state where applicable; a developer manually clearing cache is not acceptance evidence.

**NO-GO:** an obsolete or mixed-version client can perform an incorrect pre-pickup order operation or corrupt active pilot operations. An incompatible client must be safely updated or blocked from unsafe operations. Record lower-impact cache defects conditionally only with evidence that live operations are unaffected.

**Evidence:** client/frontend/backend release IDs, cache headers and asset URLs, service-worker/cache evidence if applicable, role-specific test results, and proof of safe behavior for obsolete clients. Requirement recorded; implementation and verification remain OPEN.
