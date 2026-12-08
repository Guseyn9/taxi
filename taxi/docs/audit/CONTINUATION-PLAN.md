# Frontend audit continuation and closure plan

## Purpose

The consolidated frontend closure matrix is maintained in [FRONTEND-CLOSURE-MATRIX.md](./FRONTEND-CLOSURE-MATRIX.md). Use it as the single status register; this plan records the evidence/actions needed to close each track.

This document originated as the continuation plan after audit stages 1–30 and was extended as stages 31–50 were completed. It is based on the saved inventory, numbered stage reports 01–50, the QA registry reconciliation and the explicit next actions and pilot gates in stage 09. It is a plan for completing evidence and acceptance work, not a claim that the application is ready for pilot.

## Audit baseline and rules

- Repository: `Guseyn9/taxi`
- Source baseline: `main` at `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Exclude `review/10-qa-review` and the unavailable local QA worktree from source conclusions.
- Keep source observations, documented claims, executed tests, and unverified deployment/backend claims separate.
- Do not modify application code on the audit branch. Record findings and evidence only. Remediation belongs in separately approved implementation branches/PRs.
- Do not create a PR for the audit package until the audit and closure evidence are complete and explicitly approved.

## What is already covered

Stages 01–10 established the source inventory, API register, forms, driver actions, page flows, Redux/Saga ownership, Platform Interface/FSM boundaries, runtime/build integrations, test/pilot gates, and reconciliation of the 68-entry QA registry.

Stages 11–25 deepened reachability and lifecycle tracing: passenger action dispatch, chat/SOS/rating, passenger mutations and candidate fallback, local order state, passenger order lifecycle/history, reload/auth/account isolation, driver reload/map recovery, cross-role synchronization, terminal transitions/concurrency, and API failure/timeout recovery.

Stages 26–30 covered frontend security/secrets, uploads/user content, dependency supply chain, production/browser delivery, and public repository/emulator/CI artifact exposure.

The initial inventory counted 626 source files, 51 source test files and 12 Playwright E2E specifications. Those are inventory counts, not coverage claims.

## Remaining work, in execution order

### Work package A — Re-establish reproducible test evidence

1. Pin and record the exact current `main` SHA before any new execution; verify it against the audit baseline and record any drift.
2. Run Jest/unit tests, TypeScript and the production build against that exact SHA. Retain raw logs, exit codes, environment/runtime versions and artifact hashes.
3. Run the Playwright suite against the explicitly selected test tenant. Record the exact backend tenant/version, frontend SHA, test account set, run ID and whether retries were enabled.
4. Inspect trace/report artifacts for every Playwright project and failure/retry path. Establish what authentication data, personal data, URLs and request/response bodies are retained; verify redaction and retention.
5. Add/identify tests for the gaps already documented: passenger Chat WebSocket, rating payload/error/retry/readback, waiting-time and price business errors, candidate fallback consistency, passenger completion, simultaneous terminal commands, two-context Passenger↔Driver synchronization, and reload/account-switch recovery.
6. Do not treat a retry-passing scenario as stable. Run a controlled no-retry stability pass after deterministic test isolation is established.

**Exit evidence:** one immutable test report tied to an exact frontend SHA and backend tenant; raw Jest, TypeScript, build and E2E results; artifact confidentiality review; explicit list of untested scenarios.

### Work package B — Resolve frontend/backend contract gates

1. Boarding PIN: verify server-side validation of a well-formed incorrect code, binding to the correct order/driver/passenger, replay behavior, attempt limits and audit logging. Frontend digit-shape validation is not identity verification.
2. Offer classification: agree the canonical server field/contract; resolve the observed `b_cars_count=0` readback as `"1"` behavior on tenant `gruzvill`; add a real-tenant regression test. Do not rely on a frontend heuristic over an unverified field.
3. Pricing: document canonical amount units, currency (MAD for Morocco), rounding, price authority, quote expiry, customer override semantics and server-side validation. Verify ETA authority and fallback behavior.
4. Order lifecycle: document authoritative states and legal transitions for Standard, Voting and Offer; verify cancellation/finish idempotency, concurrent command handling, terminal-state readback and recovery after ambiguous timeouts.
5. Passenger/Driver transport boundary: list each mutation still routed through Legacy versus FSM, define the accepted pilot scope, and verify that UI feature flags do not imply a transport migration that has not occurred.
6. Confirm backend error envelopes and HTTP-200 business-error behavior for the methods flagged in stages 16, 18, 20, 24 and 25.

**Exit evidence:** versioned API/state contract, backend owner decisions, tenant-backed positive and negative tests, and a per-operation Legacy/FSM matrix. Any unresolved server-side identity, pricing or terminal-state contract remains a pilot blocker.

### Work package C — Close security, privacy and public-surface findings

1. Revoke/rotate credentials committed in emulator configuration and browser emulator code. Do not reproduce secret values in reports or logs.
2. Verify that emulator and diagnostic controls are absent or strongly gated in production and cannot mutate real accounts/orders through a public UI.
3. Remove or neutralize hard-coded/browser-exposed privileged tokens; inspect the emitted production bundle and actual runtime requests. Treat every `REACT_APP_*` value as public.
4. Inspect all retained CI traces/artifacts, especially failure and retry artifacts, for tokens, cookies, account identifiers and personal data. Define redaction and least-retention policy.
5. Verify upload size/count/type enforcement, server-side MIME/content validation, private-file authorization and download ACLs. Review Base64 and Sandbox import limits.
6. Review the JSON-form HTML sink and all external configuration/script trust boundaries; verify CSP and other response headers on the deployed host/CDN.
7. Verify public build contents, source maps, public test reports, emulator files, map datasets and environment-file exclusion. Rotate any exposed credentials even if current validity is unknown.
8. Review analytics/network monkey-patching for compatibility and unintended side effects; verify actual requests rather than treating the guard as a security boundary.

**Exit evidence:** secret-rotation record, production bundle/public-URL inspection, CI artifact review, upload/ACL tests, deployed header report and privacy-safe telemetry evidence.

### Work package D — Verify deployment and Morocco pilot configuration

1. Obtain the actual pilot URL and identify the deployed frontend SHA, backend/PHP version, FSM version, tenant, configuration/dictionary version and deployment timestamp.
2. Inspect effective response headers, CORS, caching, CSP, HSTS, frame/MIME/referrer/permissions policies, source maps and service-worker behavior at the deployed URL.
3. Verify environment parity and rollback compatibility between frontend, backend, FSM and dictionaries. A successful frontend build or Vercel check alone is insufficient.
4. On the intended Moroccan pilot tenant, verify MAD currency, tariff units and rounding, PETIT/GRAND license rules, city/zone boundaries, allowed pickup/drop-off combinations, vehicle classes and local configuration.
5. Measure mobile cold-start and map behavior using the actual shipped assets and representative network conditions; confirm whether the large Agadir graph/XML assets are needed and how multi-city coverage is configured.
6. Exercise supported browsers and physical Android/iOS devices, including permission denial, GPS loss/recovery, background/resume, orientation and poor connectivity.

**Exit evidence:** deployment manifest, effective-header and bundle inspection, rollback proof, tenant configuration sign-off, and device/network test results.

### Work package E — Final pilot acceptance and audit closure

1. Execute full end-to-end journeys initiated through the passenger UI for Standard, Voting and Offer, through driver visibility/acceptance, pickup/boarding, trip progression, cancellation/finish and passenger feedback/history where supported.
2. Repeat critical journeys with two independent sessions/devices to verify cross-role synchronization and account isolation.
3. Verify reload/re-login/reconnect at each meaningful lifecycle stage and prove that stale local state cannot select another account's order or driver.
4. Run negative cases: incorrect boarding PIN, unauthorized actions, duplicate/concurrent commands, backend timeout after command acceptance, unavailable GPS, invalid coordinates, failed upload, expired auth and stale tenant configuration.
5. Record each QA registry item as verified closed, partially closed, open backend contract, open deployment/acceptance, or accepted technical debt. Link every closure to code SHA, test case and execution evidence.
6. Publish a concise pilot-readiness decision with blockers, residual risks, operating procedures, monitoring/rollback and named acceptance owners.

**Exit evidence:** signed acceptance matrix for all three order modes, exact tested versions, reproducible test results, residual-risk register and explicit go/no-go decision.

## Priority order

- **P0 — Before any real pilot:** credential rotation and emulator production gating; server-side boarding PIN validation; authoritative Offer classification; canonical price/currency contract; deployed token/authorization review; real tenant and device acceptance.
- **P1 — Before broad rollout:** terminal command idempotency/concurrency, cross-role synchronization, account isolation/reload recovery, upload ACLs, CI artifact confidentiality, deployment headers and rollback.
- **P2 — Quality and scale:** remaining Chat/Rating/waiting/price coverage, map asset optimization, analytics guard cleanup, multi-city configuration and non-functional/load testing.

## First concrete action

**Updated 2026-12-06:** Work package A1 and A2 are complete against the pinned source SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`. A2 evidence is recorded in [the current execution checkpoint](./FRONTEND-TRACK1-CURRENT-BASELINE-AND-EXECUTION-EVIDENCE.md#9-a2-completed--exact-pinned-source-execution-evidence-2026-12-06).

The next planned item remains A3: Playwright against the documented `gruzvill` tenant. On 2026-12-08 the user authorized use of the documented shared test-account scope. The repository pins the API base URL and describes the real test-account roles and live-mutating setup/action/readback/cleanup behavior. The backend deployment version (commit/release/build/deployment ID) remains unknown, and the existing E2E workflow has no `workflow_dispatch` trigger. A3 has not been run. The recorded facts and remaining gate are in [A3 tenant and run-readiness checkpoint](./FRONTEND-TRACK1-A3-TENANT-AND-RUN-READINESS.md).

A4 has a partial source/config and historical-log review; run #178's seven-day artifact is expired and cannot be inspected. See [Playwright artifact privacy/retention review](./FRONTEND-TRACK1-PLAYWRIGHT-ARTIFACT-RETENTION-REVIEW.md). A5 and A6 remain open.

## Explicit limitations

This plan does not claim access to the production deployment, private backend implementation, tenant configuration, physical devices or all retained CI artifact contents. Those require explicit evidence and access. No overall pilot approval is implied by completion of source/documentation stages 01–50.


## Revised sequencing decision — independent frontend and backend audits

The audit is now explicitly split into three sequential tracks, following the decision to assess each codebase independently before evaluating their boundary.

### Track 1 — Finish the frontend audit (current)

Continue only with evidence that can be established from the frontend repository:

1. Reconcile prior findings and test-coverage claims against the pinned frontend SHA; correct documentation inaccuracies.
2. Complete source-level frontend security, public-surface, browser-delivery and configuration review.
3. Establish reproducible frontend-only Jest, TypeScript and production-build evidence against an exact SHA when a suitable runner is available. E2E that depends on a live backend is recorded separately and is not used to imply backend correctness.
4. Produce a frontend closure matrix: confirmed fixed, open frontend defect, test gap, and external dependency deferred to integration.

Do not make backend implementation or tenant behavior a prerequisite for closing the independent static frontend review. Mark those questions as deferred cross-boundary evidence.

### Track 2 — Independent backend audit (after Track 1 closes)

Audit the backend repository separately, using its own pinned branch/SHA and its own inventory, database, API, authorization, FSM, transaction/concurrency, security and test evidence. Do not infer backend correctness from frontend adapters, API mocks, documentation or historical test results.

### Track 3 — Integration audit (after Tracks 1 and 2 close)

Compare the two independently produced contracts and run end-to-end validation across the exact frontend/backend versions and selected tenant. This is where location persistence/expiry, dispatch, boarding authority, fare semantics, lifecycle transitions, error envelopes, idempotency and cross-role synchronization are verified together.

**Closure rule:** a frontend finding may be marked closed only on frontend evidence; a backend finding only on backend evidence; an integration claim only on cross-layer execution/readback evidence. No overall pilot go/no-go is implied by closing either independent audit alone.


### Frontend security review — new P1 gate from stage 44

Stage 44 found that `b_options.pricingModel.formula` is taken from backend order data and evaluated by browser `eval()`. This is an observed code-execution sink; whether an ordinary passenger can influence the formula is not established. The frontend closure checklist must include removal of `eval`, a restricted arithmetic parser, hostile-input regression tests and verification that all order consumers use the safe parser. Do not mark the frontend security track closed while this finding remains open. Backend formula-authoring permissions are audited separately in Track 2; integration verifies the final contract in Track 3.


### Frontend security review — runtime configuration and HTML trust boundaries (stage 45)

Stage 45 traced the startup `?config=` parameter into a remote executable tenant script. The value is trimmed/defaulted but not allowlisted, and the initial query path does not pass through the separate `API.checkConfig` flow. The script populates `window.data`; registration/profile form schemas and translations from that object reach the checkbox `dangerouslySetInnerHTML` sink. The public `/sandbox` route also renders locally imported/localStorage JSON through `react-html-parser` without a visible sanitizer. No arbitrary-origin script injection, remote Sandbox propagation or production exploit was established.

Add these frontend closure checks to Work package C:
1. Replace executable tenant JavaScript with schema-validated JSON, or enforce a strict tenant identifier allowlist and validation before any script load. Test query-parameter and persisted-config inputs, including traversal-like and encoded separators.
2. Make checkbox labels text-only or sanitize a narrowly defined markup allowlist; test hostile schema labels and translation values.
3. Remove Sandbox from production or protect it explicitly; sanitize/remove its HTML block and test imported hostile JSON.
4. Keep stage 44's restricted pricing parser and hostile-input tests as a separate mandatory gate.

The stage 45 findings are frontend-source findings. Tenant publishing permissions, live config contents, CDN path handling and deployed exploitability remain unverified and must not be marked closed without the relevant evidence.


### Frontend security review — tenant-configured support navigation (stage 46)

Stage 46 found that `MessageModal` reads support destinations from tenant `window.data` and passes the selected string to `window.open(..., '_blank')` after only an email-address heuristic. No scheme allowlist or explicit opener isolation is present. The risk depends on who can publish tenant support values; no live value or browser exploit was verified.

Add these checks to Work package C:
1. Replace the string heuristic with typed support URL/email configuration and allow only approved schemes (`https:` and `mailto:` where needed); use an origin allowlist if the support website is fixed.
2. Open external destinations with explicit `noopener,noreferrer` and test that the opened context cannot navigate the originating app.
3. Add hostile-scheme, malformed URL, protocol-relative and email/URL ambiguity tests.
4. Verify tenant configuration publishing permissions and the effective production support destination.

Do not mark this finding closed based only on frontend source changes; verify the configured tenant value and browser behavior in the deployment/integration track.


### Frontend test-mode isolation — Driver emulator URL override (stage 48)

Stage 48 traced `?driverEmulator=1` / `?extEmulator=1` into persistent localStorage and the strict Driver order gate. The flag disables forced-empty active/ready/history lists and allows backend polling in the real Driver UI. The source comment identifies the intended headless emulator test workflow; production exposure and backend authorization remain unverified.

Add to Work package C and pilot deployment checks:
1. Prove the external-emulator query flag and its code path are absent or disabled in production builds, unless an explicit test capability is required.
2. If retained, require a server-issued short-lived capability scoped to test tenant/account; never trust URL/localStorage as authorization.
3. Clear the flag on logout, account switch and tenant/environment change.
4. Verify with backend negative tests that enabling the frontend flag cannot read or mutate another driver's orders.
5. Confirm the production bundle and actual tenant cannot accidentally enable the test-only mode.

Treat this as a frontend test-isolation finding and a deployment gate, not as proof of a backend authorization bypass.


### Frontend reliability/security review — URL query double-decoding (stage 47)

Stage 47 found redundant `decodeURIComponent` calls after `URLSearchParams.get()` in the Google `auth_hash` startup redirect and referral prefill paths. A query such as `?auth_hash=%25` leaves a bare percent after URLSearchParams decoding; the second decode throws. In the nested user/root Redux-Saga `all` tree, an uncaught startup generator error can cancel sibling saga workflows. This is source-derived and has not yet been reproduced against the installed Redux-Saga runtime.

Required closure:
1. Remove second decoding from all three query-parameter paths.
2. Isolate malformed redirect parsing so it cannot terminate root/domain watchers.
3. Add unit tests for residual percent, malformed escapes, UTF-8, Unicode, plus signs and valid encoded values.
4. Add a root-saga regression test proving malformed `auth_hash` cannot cancel unrelated watchers.
5. Verify referral prefill safely ignores malformed values without uncaught component-effect errors.

Treat URL-47-01 as P1 until the root-saga regression is executed successfully. Source inspection alone is not closure evidence.


### Frontend diagnostic privacy review — URL query values in exported logs (stage 49)

Stage 49 found that diagnostic environment snapshots serialize the complete `window.location.href` and `window.location.search`. The sanitizer redacts sensitive object keys but treats strings as opaque. The Google callback's `auth_hash` is read from the query and exchanged at `/token`, while the inspected callback handler does not remove it from browser history. If a diagnostic export is created while the parameter remains present and the file is shared, the exchange credential may be disclosed.

Add to Work package C and the frontend closure matrix:
1. Remove raw query strings from diagnostics or redact credential/personal-data parameters before serialization.
2. Remove the callback credential from browser history after capturing it for exchange.
3. Add sentinel-secret tests for interface, flow and all-log exports, including encoded values.
4. Confirm `auth_hash` expiry and replay semantics during the independent backend/integration audit.

The finding is conditional on the credential being present at export time and the exported file being shared. No automatic upload or actual exposure was observed. Keep URL-49-01 open until export-redaction tests pass.


### Frontend documentation reconciliation — completeness stage 50

Stage 50 checked the audit folder tree and README references. All 49 numbered reports from 01 through 49 exist, with no missing or duplicate numbered report files. The README progress table had all 49 stages but was out of order at stages 30 and 42 and contained a stray duplicate Stage 23 bullet before the title. The closure matrix also lacked explicit coverage rows for foundational stages 01–10 and baseline-revalidation stage 31. These documentation defects were corrected; the canonical Stage 47 report was retained and its duplicate removed.

This stage closes documentation consistency only. It does not close the frontend audit, execute tests, validate production configuration or approve pilot readiness.

Remaining Track 1 exit evidence:
1. Re-run Jest, TypeScript and production build against the pinned frontend SHA in a clean checkout; preserve logs, environment versions and exit codes.
2. Execute the stage-specific regression tests for stages 44–49, including the root-Saga malformed-query test and diagnostic export redaction tests.
3. Verify production bundle/test-mode exclusion and effective browser security headers.
4. Close or explicitly risk-accept all open frontend findings in `FRONTEND-CLOSURE-MATRIX.md`; move backend/deployment dependencies to their own evidence owners rather than marking them closed.
5. Once these frontend-only conditions are satisfied, begin the independent backend audit. Do not start integration closure until both independent audits have their own evidence.


## Stage 55 continuation checkpoint — problem-to-task mapping

Stage 55 completed on `audit/frontend-inventory`. The branch now contains `55-frontend-problem-to-fix-task-mapping.md`, which maps all 138 active Problem IDs to 39 proposed remediation, decision and evidence tasks (FE-T001…FE-T039), with dependencies and acceptance criteria. FRP-101 and FRP-103 remain historical aliases and are not separate remediation items. No FRP priorities were changed. No application source, tests, manifests, lockfiles, CI or deployment files were changed; no tests/build were run.

### Next step — Stage 56

Validate Stage 55's one-to-many mapping against the complete observation crosswalk and the 140-row attribute matrix. Specifically:
1. Prove every active FRP ID is mapped exactly once or has an explicit alias/deferred disposition; prove every observation is represented by at least one FRP and mapped task.
2. Identify task groups that combine independently owned code paths or incompatible acceptance evidence; split only where the source evidence supports independent fixes.
3. Add exact source-report/observation links to each task, and task-level priority inheritance without changing the source FRP priorities.
4. Reconcile task dependencies and acceptance criteria against the attribute matrix; flag criteria that require backend, tenant, device, CI or production evidence.
5. Record coverage counts and exceptions. Do not implement fixes, run tests, change priorities or imply pilot readiness.

Starting branch HEAD before Stage 56: `68ee14aa5a214f27c3570a0fb127b9b32e237d11`. Verify the actual branch head before continuing; do not assume this checkpoint remains current if another writer has committed.


## Stage 56 continuation checkpoint — task coverage and boundary validation

Stage 56 completed on `audit/frontend-inventory`. Report: `56-frontend-task-coverage-and-boundary-validation.md`. The task map now has 44 work packages (FE-T001…FE-T044). All 138 active Problem IDs are assigned exactly once; FRP-101 and FRP-103 remain historical aliases. The crosswalk represents all 138 active IDs; FRP-127 has two source observations for one normalized problem. Five omissions in the first Stage 55 task table (FRP-003, FRP-025, FRP-029, FRP-064, FRP-065) were assigned to FE-T040…FE-T044.

Stage 56 added source-report traceability and task-level inherited priority summaries without changing original FRP priorities. It identified broad work packages that must be decomposed into child implementation/evidence tickets before coding. No application source, tests, manifests, lockfiles, CI or deployment files were changed; no tests/build were run.

### Next step — Stage 57

Decompose the split-required work packages identified in Stage 56 into atomic implementation/evidence tickets. For each child ticket:
1. Assign one or a small coherent set of FRP IDs; preserve the original priority qualifiers and evidence grades.
2. Link the exact source report(s) and observation IDs; keep cross-layer/backend/deployment gates separate from frontend-only fixes.
3. State one correction objective, owner/dependency owner, affected surface and independently verifiable acceptance criteria.
4. Preserve parent work-package IDs as grouping references; do not renumber FRP IDs or change their priority.
5. Do not estimate hours until code ownership and external contracts are confirmed. Do not implement fixes, run tests or imply pilot readiness.

Verify the current branch HEAD before Stage 57; do not assume the checkpoint remains current if another writer has committed.


## Stage 57 continuation checkpoint — atomic child-ticket decomposition

Stage 57 completed on `audit/frontend-inventory`. Report: `57-frontend-atomic-child-tickets.md`. The 17 split-required parent packages have been decomposed into 84 child tickets, each tied to exactly one FRP ID. The child tickets preserve source-report links, exact crosswalk observations, original priorities, evidence grades, affected role/operation and dependency/evidence owner. Implementation owners are deliberately unassigned: the reviewed audit sources do not establish actual code ownership. No effort estimates were created. No application source, tests, manifests, lockfiles, CI or deployment files were changed; no tests/build were run.

### Next step — Stage 58

Perform an ownership and source-location verification pass before implementation:
1. Inspect repository CODEOWNERS, package/component boundaries and actual contributor ownership; propose owners by path only where evidence supports it.
2. Verify each child ticket's affected source locations against the pinned source baseline `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`; record exact paths/symbols, without claiming a new source audit if a file cannot be inspected.
3. Separate implementation owner from dependency/evidence owner; identify product, backend, tenant, CI and deployment approvals still needed.
4. Confirm that P0 and conditional P0/P1 qualifiers remain visible, especially FRP-052 and emulator/authorization gates.
5. Do not implement fixes, change FRP priorities, estimate hours, run tests or infer pilot readiness. Start implementation only after the user explicitly authorizes it.

Verify the current branch HEAD before Stage 58; do not assume this checkpoint remains current if another writer has committed.


## Work package A execution update — 2026-12-06

| Item | Current state | Evidence / blocker |
|---|---|---|
| A1 — pin source baseline | COMPLETE | `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`; no source drift from the audit baseline. |
| A2 — Jest, TypeScript, production build | COMPLETE | Exact-SHA Actions run #5; Jest 51 suites / 412 tests passed, `tsc --noEmit` passed, and the Vercel-configured production build passed. Raw evidence and build hashes retained in artifact `audit-a2-pinned-47634795785-1`. |
| A3 — selected-tenant Playwright | PREPARATION RECORDED / NOT STARTED | User authorization to use the documented shared test-account scope was received 2026-12-08. E2E README pins tenant label `gruzvill`, API base `https://ibronevik.ru/taxi/c/gruzvill/api/v1`, account roles and live-mutating test behavior. Backend commit/release/build/deployment identity remains unavailable; see [A3 tenant and run-readiness checkpoint](./FRONTEND-TRACK1-A3-TENANT-AND-RUN-READINESS.md). |
| A4 — trace/report privacy and retention | PARTIAL / OPEN | Pinned config and run #178 logs reviewed. Other scenario traces are documented as containing session tokens; run #178 uploaded 34 files but its seven-day artifact has expired, so binary contents and ACLs could not be inspected. |
| A5 — close identified test gaps | IDENTIFICATION COMPLETE / IMPLEMENTATION OPEN | Eight required regression areas mapped to existing Jest/E2E coverage and missing assertions in `FRONTEND-TRACK1-A5-TEST-GAP-MATRIX.md`. New tests belong on an approved implementation branch; audit branch remains documentation-only. |
| A6 — no-retry stability | OPEN | Requires deterministic isolation and coordination with the shared backend; run #178 had two flaky retries. |

A2's initial build with default GitHub `CI=true` failed on warning-as-error behavior. The successful retry used the exact build command from pinned `taxi/vercel.json` with `CI=false`; build completed with warnings. The `npm ci` audit summary reported 175 vulnerabilities (7 low, 109 moderate, 49 high, 10 critical); this is a dependency-audit observation for Stage 28, not a reason to rewrite lockfiles in the audit branch.


## Stage 58 continuation checkpoint — 2026-12-08

**Documentation reconciliation — lockfile license counts (2026-12-08):** Recounted the pinned `taxi/package-lock.json` v3 directly. The `packages` object has 2,124 records: 2,121 versioned dependency records, two local-link records and one root-project record. The versioned dependency records contain 1,217 explicit `license` fields and 904 missing fields; the two local links and root record also lack `license`, yielding 907 missing fields across all 2,124 records. Stage 28 now includes the raw license-field distribution for the 2,121 versioned dependency records; Stage 58's FRP-123/124 evidence uses the same explicit denominators. This resolves the apparent count discrepancy without changing the source baseline or any FRP classification. See [Stage 28](./28-dependencies-and-supply-chain.md#supply-28-11--license-metadata-is-incomplete-for-many-lock-entries) and [Stage 58](./58-frontend-owner-and-source-location-verification.md).

Stage 58 evidence pass is complete. The recursive repository tree contains no `CODEOWNERS`, `OWNERS`, `MAINTAINERS` or contributor ownership manifest; no implementation-team roster was found, so named implementation owners remain unassigned. All 84 child-ticket source mappings and test-path dispositions are reconciled into the Stage 57 register and closure matrix. No tests were newly executed; exact-SHA A2 evidence remains 51 suites / 412 tests passed. No application source, tests, CI or deployment files were changed. See [Stage 58 report](./58-frontend-owner-and-source-location-verification.md).

## Stage 59 continuation checkpoint — 2026-12-08

Stage 59 reframes the immediate goal around pilot admission and operational control rather than completing every backlog item before pilot. It adds a separate pilot disposition (NO-GO, CONDITIONAL NO-GO, PILOT + MONITOR, OUT OF PILOT SCOPE, DEFERRED HARDENING), initial gates, S0–S3 response levels and a minimum event contract. Original FRP priorities and evidence grades remain unchanged.

The frontend already has RAW, Flow, Decision and Interface journals, but the inspected implementation stores them in browser localStorage and supports manual export/clear; no central live ingestion/alerting path was established. A small supervised pilot can use end-of-shift bundle collection only if buffers are checked for truncation. A larger/remote pilot requires authenticated central ingestion and privacy controls before it can be called monitored.

The user has confirmed that **Standard, Voting and Offer are all in the first pilot**; Voting is critical and must not be disabled. The user also fixed the pilot's critical boundary at physical passenger pickup: pre-pickup creation, visibility, candidate/driver selection, acceptance, confirmation and authoritative assignment are NO-GO gates. After pickup, boarding-code registration (FRP-003/064) and trip-state bookkeeping (FRP-073) may be handled verbally and are PILOT + MONITOR, unless safety, authorization, cross-order integrity or data isolation is affected. Settlement is cash-only by offline in-car meter or oral agreement at boarding; app fare calculation/display/settlement (FRP-066…072) is not a launch gate. FRP-065 Offer classification and Voting pre-pickup assignment/confirmation remain mandatory. Other pilot choices and authoritative backend/tenant/deployment/physical-device evidence remain open. See [Stage 59 — pilot readiness and observability](./59-pilot-readiness-and-observability.md).

### Next step — Stage 60: pin pilot profile and convert conditional gates

Treat Standard, Voting and Offer as confirmed enabled modes; preserve Voting as a critical pre-pickup path. Apply the pickup boundary and cash/oral-settlement policy already recorded in Stage 59. Record remaining enabled features, onboarding model, GPS/dispatch fallback, device-sharing model, and operational owner. Then turn remaining conditional dispositions into NO-GO, PILOT + MONITOR or OUT OF PILOT SCOPE. Obtain backend, tenant, deployed-build and physical-device evidence for the hard gates. Do not start implementing broad backlog items before this admission matrix is agreed; implement the smallest set of changes needed to close NO-GO gates and add monitoring for accepted residual risks.


## Pilot admission policy refinement — 2026-12-08

The product owner clarified the first-month operating model. This supersedes broader security/privacy/identity gates elsewhere in this plan for pilot admission:

1. The service allocates demand to an available vehicle. The driver is a functional operator of the vehicle; driver-person matching and checking the driver's legal documents are outside the platform's pilot responsibility.
2. The business objective is prompt vehicle arrival, not continuity of a particular named driver.
3. Passenger personal data is not a standalone pilot NO-GO category. Record privacy-only findings as hygiene unless they enable live order/service manipulation or a mandatory legal launch condition is specifically established.
4. Commission and subscription are inactive in month one. Remove them from pilot acceptance and authorization criteria. Cash settlement is outside the app; app fare calculation/display is not a gate. Offer terms remain critical only when they influence pre-pickup vehicle selection.
5. Security/authorization NO-GO is limited to demonstrated or deployment-relevant paths that can corrupt, divert or falsely confirm live pre-pickup orders; create operationally significant fake demand; materially disrupt the live pilot service; expose credentials capable of those actions; or create a concrete safety/mandatory legal launch issue.
6. Do not require broad identity/role hardening, driver-document upload/verification, privacy-only controls, or client-side route-guard/token-storage changes as independent pilot gates. Keep source findings in the register; narrow only their pilot disposition.
7. Emulator/test controls are NO-GO only if they can mutate or disrupt the live pilot environment. A public artifact, trace, key or credential is not by itself proof of a pilot blocker; establish its capability and live reachability.

The minimum pilot-critical path remains Standard, Voting and Offer order creation, visibility, selection, acceptance, confirmation and authoritative vehicle assignment through physical pickup. No application source or tests were changed by this documentation policy update.

## Stage 60 continuation checkpoint — first-order verification and driver trust

The product owner identified fake customer orders as a direct threat to driver trust. The risk is mode-independent in business impact but has three distinct manifestations: false acceptances in Standard, wasted evaluation/quoting in Offer, and competition against fictitious demand in Voting. All three modes remain enabled in the pilot, so the anti-fake-demand gate applies to all three.

### Stage 60 — required policy and evidence

Adopt first-order WhatsApp phone verification for new customer accounts:

1. Hold the first order of a new account as unverified.
2. Do not expose it to drivers, publish it in Standard dispatch, or admit it to Voting or Offer until the account phone number is confirmed with a one-time WhatsApp code.
3. After successful verification, release the intended order and mark the account phone-verified.
4. Do not challenge every repeat order by default; subsequent orders from a verified account proceed normally unless a separate abuse signal requires review.

Backend enforcement is mandatory. Frontend-only hiding is not sufficient. Add code expiry, incorrect-attempt and resend limits, account/phone binding, and protection against parallel unverified first orders. Never log the OTP value. Provide an operator-visible way to report and review suspected fake orders. Phone verification reduces low-effort fake demand but does not prove that every later order is genuine.

**Pilot disposition:** NO-GO if an unverified first order can reach any driver-facing list, notification, candidate selection or Offer/Voting path. WhatsApp delivery failure must not silently bypass the hold; define an operator recovery procedure before launch.

### Required work and acceptance evidence

- Backend: persist verification state and enforce it on order publication and every driver-facing/API path.
- WhatsApp integration: issue, expire, resend and validate one-time codes with bounded attempts.
- Frontend/client: show a simple pending-verification state and allow code entry without exposing the order prematurely.
- Tests: verify all three modes are blocked before confirmation; direct API bypass is rejected; successful verification releases only the intended order; repeat orders from a verified account do not require another code under normal conditions; expiry, wrong-code, retry and resend limits work; OTP values never enter logs.
- Operations: define handling for WhatsApp delivery failure and operator review of suspected fake orders from already-verified accounts.

This is a policy and work-package definition only. Do not claim implementation or test completion until the backend, WhatsApp integration, client and negative-test evidence are inspected. Preserve original FRP IDs, priorities and evidence grades; create or map implementation tickets only after checking the current task register to avoid duplicate work.

### Stage 60 additional requirement — service availability notice

Add an operator-controlled maintenance/unavailability mode to the pilot profile.

- The operator can remotely activate/deactivate a service-paused state and publish a short message for planned maintenance or emergency work, without requiring a client release.
- Passenger and driver clients both display the notice clearly. Planned maintenance includes a time window when known; emergency notices do not promise an unknown restoration time.
- While paused, the backend rejects new order creation/publication and driver new-order selection/acceptance. Frontend-only blocking is insufficient.
- Existing accepted orders and active trips are not silently cancelled or corrupted. Users retain access to their current order details and the agreed contact/fallback path.
- Define behavior when the client cannot refresh availability state; stale state must not be treated as permission to submit new orders.
- Log who activated/deactivated the pause, when, and which message was displayed.

**Acceptance evidence:** test planned and emergency pause, passenger and driver presentation, backend/API rejection of new demand, restoration, stale/offline clients and preservation of active assignments/trips. Treat inability to pause demand and notify users, or corruption/stranding of active orders, as NO-GO.

The feature is a requirement only; backend and WhatsApp checks for the previous first-order verification change remain part of that change's implementation test, as clarified by the product owner.

### Stage 60 additional requirement — cache invalidation and stale client versions

Add a release-update verification track for both Passenger and Driver clients. The objective is to prove that users cannot silently continue using obsolete or mixed-version code after deployment.

Verify the effective HTML/browser/WebView/CDN cache policy; content-hashed/versioned assets; atomic HTML-to-assets release consistency; service-worker/PWA update discovery, activation and precache replacement if present; long-lived open tabs and suspended/resumed clients; offline/online transitions; interrupted deployment and rollback; and retirement of old bundles without damaging active-order/session data.

Compare the client build ID with deployed frontend/backend release IDs. If the client is incompatible, require a controlled update/reload or block unsafe operations server-side. A manual cache clear by a tester is not proof of the production update mechanism.

Acceptance run: cold and warm cache, release while Passenger and Driver clients are open, resume after suspension, offline/online transition, interrupted update and rollback, on actual pilot delivery channels and physical devices. Inspect response headers, requested asset versions and service-worker state where applicable.

**NO-GO** if stale/mixed code can incorrectly create, expose, accept, select, confirm or assign a pre-pickup order, or corrupt an active pilot operation. Required evidence includes client and deployed release IDs, effective cache headers, asset/version evidence, service-worker evidence if applicable, and separate Passenger/Driver results. This is a verification requirement only; do not mark implementation or tests complete until evidence is collected.
