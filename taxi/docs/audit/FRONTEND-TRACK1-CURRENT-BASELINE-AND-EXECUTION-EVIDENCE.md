# Track 1 — current baseline and execution-evidence checkpoint

## Scope and checkpoint

- Checked: 2026-12-06.
- Repository: `Guseyn9/taxi`.
- Audit branch HEAD before this documentation update: `ccb110c1cac2ce5529f1b958b0bc88ea8ea37f60`.
- Pinned frontend source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- Branch comparison: `audit/frontend-inventory` is 188 commits ahead of `main`, 0 behind; merge base is the pinned baseline.
- The `main` branch still points to the pinned baseline. No application-source drift was found relative to the source baseline.
- This checkpoint records repository/CI evidence only. No application code, tests, CI workflows, deployment settings, secrets, or existing FRP IDs/priorities were changed.

## 1. Exact baseline and workflow evidence

The audit branch HEAD is `ccb110c1cac2ce5529f1b958b0bc88ea8ea37f60`. GitHub Actions was queried for runs attached to this exact commit for both `push` and `pull_request` events; neither query returned a workflow run.

The workflows present at the checkpoint are:

| Workflow | Trigger | What it executes | Evidence boundary |
|---|---|---|---|
| `.github/workflows/e2e.yml` | Pull requests; pushes to `main` | Playwright E2E against the shared live backend and test accounts | Not a frontend-only Jest/TypeScript/build runner. The audit branch has no run attached to this SHA. |
| `.github/workflows/trip-finish-isolated.yml` | Manual `workflow_dispatch` only | Repeated Playwright trip-finish/interruption scenarios, serially, against the same shared live backend/accounts | Not a general test/build workflow. Running it requires coordination because it uses shared live test accounts. |

No dedicated GitHub Actions workflow for Jest/unit tests, TypeScript checking, or production build exists at this checkpoint.

## 2. Package scripts and build side effect

The pinned `taxi/package.json` defines:

- `test:nix`: Jest through the repository's test runner, with watch mode disabled.
- `build:nix`: production build through the repository's build runner.
- `test:e2e`: Playwright.
- No `typecheck` script is defined. A direct TypeScript invocation would need to be selected and recorded separately; it has not been executed here.

The build/start lifecycle invokes `taxi/pre-build.js`. That script writes a new `buildTimestamp` into tracked `taxi/src/version.json`. Therefore, a clean-checkout build must record the pre/post working-tree state and distinguish a generated timestamp mutation from application-source changes. No build was run in this checkpoint.

The Vercel build command in `taxi/vercel.json` sets `GENERATE_SOURCEMAP=false`, `WEBPACK_SKIP_MINIFY=true`, `WEBPACK_MINIFY_PARALLEL=2` and `CI=false` before `npm run build`. This is repository configuration, not evidence of the actual generated artifact contents.

## 3. Vercel deployment status — limited evidence

GitHub reports a successful Vercel status context for the audit HEAD:

- Context: `Vercel`
- State: `success`
- Description: `Deployment has completed`
- Status timestamp: `2026-12-06T09:17:49Z`
- Deployment record referenced by the status: `HxQRLVp3B36EMcaKmTK1kSKZHsK2`

This is evidence that GitHub received a successful deployment status. It is **not** a substitute for retaining and inspecting the build log, generated build tree, deployed JavaScript bundle, source maps, public files, effective response headers, or deployment environment.

The connected Vercel access could not retrieve the deployment details/logs for the owning team. The team authorization request also failed to resolve the team. No deployment artifact or production URL was inspected, and no claim is made about deployed bundle contents or effective headers.

## 4. Work-package A disposition

| Plan item | Result at this checkpoint |
|---|---|
| A1 — pin exact current `main` SHA and compare with audit baseline | **Completed.** `main` remains exactly `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`; no source drift. |
| A2 — run Jest/unit tests, TypeScript and production build against exact SHA | **Completed on 2026-12-06.** Exact-SHA Actions run #5 checked out `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`; Jest 51/51 suites and 412/412 tests passed, `tsc --noEmit` passed, and the exact Vercel production build command completed successfully. Raw logs, exit codes, source/build hashes and the build tree are retained in Actions artifact `audit-a2-pinned-47634795785-1`. See section 9. |
| A3 — Playwright against a selected tenant | **Open / separate live-backend evidence.** The existing workflow uses shared accounts/backend; no run was triggered as part of this frontend-only checkpoint. |
| A4 — inspect Playwright traces/reports | **Partial / open.** Pinned config and run #178 logs reviewed; artifact expired before binary inspection and ACL verification. See the Playwright artifact privacy review. |
| A5 — close identified test gaps | **Identification complete / implementation open.** Eight target areas mapped to existing tests and missing assertions; see the A5 test-gap matrix. New tests must be added on an approved implementation branch. |
| A6 — no-retry stability pass | **Open.** Requires deterministic isolation and coordination with the shared backend. |

## 5. Safe continuation boundary

- Do not treat the Vercel status context as a fresh Jest, TypeScript or build report.
- Do not trigger the existing live-backend E2E workflows as a substitute for frontend-only checks.
- The isolated `audit-a2-pinned.yml` workflow is an audit-only runner on `audit/frontend-inventory`; it checks out the immutable source SHA separately and does not change `main` or application source. Do not reuse it as a production deployment workflow.
- Keep the source baseline pinned. The completed A2 report names the exact frontend SHA, Node/npm versions, commands, exit codes, raw log artifact and build hashes.
- Preserve the separate frontend, backend and integration closure rules.

**Conclusion:** Work-package A1 and A2 are completed with pinned-source evidence. A3–A6 remain open; no live-backend E2E or no-retry stability result is claimed by this checkpoint.


## 6. Historical local A2 attempt — runner unavailable (2026-12-06)

This was an initial failed route and is superseded by the successful exact-SHA Actions execution in section 9. It does not represent the final A2 status.

A follow-up attempt was made to execute A2 outside GitHub Actions, using the exact pinned source SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.

### Source retrieval

- GitHub API access succeeded for the exact commit and its recursive tree; the commit resolves to tree `d3431925a3de3f1bdddbdc3e63936c552ebfa563`.
- The pinned `taxi/package.json` was fetched and inspected.
- Attempted to download the exact commit archive from GitHub codeload using both the container download facility and `curl`.
- The local `curl` attempt failed before HTTP/TLS with: `curl: (6) Could not resolve host: codeload.github.com`.
- The container download facility could not retrieve the archive because the URL was not accessible to its URL-view gate; opening the codeload URL through the web retrieval path also returned an internal access error.
- Consequently, the full repository source and lockfile were not materialized in the execution container. GitHub text/API access does not provide a local checkout or a way to run the repository scripts.

### Local runtime

The execution container reports:

| Component | Observed value |
|---|---|
| Node.js | `v22.16.0` |
| npm | `10.9.2` |
| Git | `2.47.3` |
| Pinned package engine requirement | `node 24.x` |

The local Node runtime therefore does not satisfy the package's declared engine requirement. No Node 24 runtime or complete source checkout was available in the container.

### A2 result

- Jest: **NOT RUN** — source checkout and dependencies unavailable.
- TypeScript: **NOT RUN** — source checkout and dependencies unavailable; package has no dedicated `typecheck` script.
- Production build: **NOT RUN** — source checkout and dependencies unavailable; declared Node engine also mismatches the local runtime.
- No exit codes, test counts, build artifacts or artifact hashes are claimed.
- No application files were changed. No E2E workflow was triggered; shared live-backend accounts were not touched.

**Precise blocker:** provide an execution environment with repository access (or a prepared checkout of the exact SHA), Node.js 24.x, and the pinned npm dependencies/lockfile. Once available, run the three commands against that immutable SHA and preserve raw logs plus pre/post working-tree status. This local attempt does not close A2; it narrows the missing dependency to source/dependency availability and a compatible Node runtime.


## 7. Historical frontend-checks run inspected — not baseline evidence

A further check located and inspected GitHub Actions run **#24** (Frontend checks, run ID `45151487922`, 2026-11-23). This run was not attached to the pinned baseline SHA.

- PR head SHA: `dd34a83ba07f651ba22c829309e0b65cd44cddd8`.
- The jobs checked out the PR merge commit: `6c7364c8ec836ca99e93d463cc906bc679b31c1f`.
- The merge commit is **diverged** from the pinned baseline `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf` (77 commits ahead, 20 behind; merge base `1d4065058c90e9ad39dfb301bc3affc3da8847a5`). It is not a valid substitute for an exact-baseline run.
- The `frontend-checks.yml` workflow was added on that later PR line; it is absent from the pinned baseline tree. The workflow run's successful status therefore does not establish that the same runner is available on the pinned `main` baseline.

The job logs provide the following historical results:

| Check | Job | Historical result |
|---|---|---|
| Jest/unit | Frontend unit | `238 passed, 238 total`; `1402 passed, 1402 total` |
| TypeScript | Frontend typecheck | `npm run typecheck` → `tsc --noEmit`; job succeeded |
| Production build | Frontend build | `Compiled successfully`; five Webpack compilation completions; job succeeded |
| Runtime | All three jobs | Node `v24.22.3` |
| Dependency install/audit | All three jobs | `npm ci` succeeded; log reports `found 0 vulnerabilities` |

The run had no downloadable Actions artifacts. The logs were inspected directly. The successful job summaries and log lines are historical execution evidence only; they do not close A2 for `8cd07c9...`.

This discovery refines, but does not remove, the A2 blocker: the project has demonstrated a working Node 24 CI configuration on a later, divergent PR merge. That workflow and run are not present on the pinned baseline. A fresh run against the exact pinned SHA still requires a runner path that checks out that SHA, or a prepared exact-SHA checkout in an environment with Node 24.x and dependencies.


## 8. Exact-SHA Actions runner setup and initial attempts

An isolated workflow was added on `audit/frontend-inventory` only:

- Workflow file: `.github/workflows/audit-a2-pinned.yml`.
- Initial workflow commit: `6ea02f76f5811d27258cb472d7d5c1eb5e5ad593`; workspace path fix: `511072ab8be13d6dbee2b23a13ca3ca27b7dcea1`; production-command alignment: `24b4df318d0df5ead887dbfc5b82624d16980149`.
- Workflow ID: `442853665`.
- The job checks out the immutable target SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf` into a separate `source/` directory, installs Node 24.x and locked dependencies, runs Jest and TypeScript, and runs the production build with the exact command and environment from the pinned `taxi/vercel.json`.
- It retains raw logs, exit codes, before/after git status, build file hashes and the generated build directory as a 30-day Actions artifact. It does not change `main`, application source, or invoke shared-backend E2E tests.

Initial workflow runs #1–#3 failed before creating a job because the evidence-directory expression was invalid at job scope. The path was corrected. Run #4 created the job and successfully installed dependencies and ran Jest/TypeScript, but its first production-build attempt used default GitHub `CI=true`; the build treated existing Browserslist/Sass warnings as errors. The workflow was then aligned with the actual Vercel build command. Run #5 completed successfully; details are in section 9.



## 9. A2 completed — exact pinned-source execution evidence (2026-12-06)

### Run identity and environment

- GitHub Actions run: **#5**, run ID `47634795785`.
- Workflow job: `A2 on pinned source SHA`, job ID `146035324490`.
- Workflow commit: `24b4df318d0df5ead887dbfc5b82624d16980149`.
- Source target SHA: `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- Checked-out SHA recorded by the runner: exactly `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- OS: Linux / GitHub-hosted `ubuntu-latest`.
- Node.js: `v24.22.3`.
- npm: `11.19.1`.
- `npm ci`: success; 2,037 packages added, 2,040 audited.

### Check results

| Check | Exact command | Exit code | Result |
|---|---|---:|---|
| Jest/unit | `npm run test:nix -- --runInBand` | 0 | **PASS** — 51 suites, 412 tests |
| TypeScript | `npx --no-install tsc --noEmit` | 0 | **PASS** |
| Production build | `GENERATE_SOURCEMAP=false WEBPACK_SKIP_MINIFY=true WEBPACK_MINIFY_PARALLEL=2 CI=false npm run build` | 0 | **PASS** — build folder ready to deploy |

The TypeScript command is direct because the pinned package has no `typecheck` script. The production command matches the build command in the pinned `taxi/vercel.json`. The build completed with warnings, including stale Browserslist data and Sass legacy API / `@import` / deprecated color-function warnings. The same build under default GitHub `CI=true` failed because the build treats warnings as errors; that is not the configured Vercel production command. The Vercel-configured command with `CI=false` passed.

### Dependency audit observation

The `npm ci` output reports **175 vulnerabilities** in the installed dependency tree: 7 low, 109 moderate, 49 high and 10 critical. Installation itself succeeded. This is a supply-chain/security observation for reconciliation with the existing dependency audit (Stage 28); it does not change FRP identities or priorities by itself. No automatic `npm audit fix` was run.

### Working-tree side effects

- Before install/build: source checkout was clean.
- After install/build: 100 tracked entries differed — 99 under the committed local dependency tree `taxi/lib/react-dev-utils/node_modules` (85 modified, 10 deleted, 5 type changes) and `taxi/src/version.json` (modified).
- The root package declares `react-dev-utils` as a local file dependency (`./lib/react-dev-utils`). `npm ci` modified tracked files within that vendored dependency tree; the build lifecycle also changed the tracked version file.
- The runner checkout was disposable and was not committed. The audit branch's application source was not modified by the run. These side effects are preserved in `git-status-after.txt` in the evidence artifact and should be considered when designing a clean local/CI execution process.

### Artifact and hashes

- Actions run: [#5 — 47634795785](https://github.com/Guseyn9/taxi/actions/runs/47634795785).
- Actions artifact: [`audit-a2-pinned-47634795785-1`](https://github.com/Guseyn9/taxi/actions/runs/47634795785/artifacts/15980814208).
- Artifact ID: `15980814208`.
- Size: 23,514,564 bytes.
- GitHub artifact SHA-256 digest: `fd22f06c9ae193a6b4b1558d7821449fa579daca1288cfc9769bceb9c39cc627`.
- Artifact contains raw `npm ci`, Jest, TypeScript and production-build logs; all three exit-code files; environment identity; before/after git status; 495 per-file build hashes; and the generated `source/taxi/build/` tree.
- Build-hash manifest SHA-256: `e7db4090ca5178a9e0d6a64130646e5ef451034fa26d92df1b3ef32be8a9eef0`.
- Artifact retention expiry reported by GitHub: 2027-01-05.

**A2 status: COMPLETE.** The three required checks ran against the exact pinned source SHA and their raw evidence is retained. The 175 dependency vulnerabilities and warning-only build output remain findings to address in the relevant audit work; they do not invalidate the successful configured production build.


## 10. A4/A5 follow-up — 2026-12-06

### A4 — Playwright artifacts

The pinned Playwright config and E2E run #178 logs were reviewed. Run #178 (exact pinned source SHA) completed with 19 passed and 2 flaky retries. Its workflow uploaded 34 files (20,536,179 bytes), including trace ZIPs, screenshots and error-context files for failed attempts. The seven-day artifact has expired and cannot be downloaded now. The source config explicitly disables trace for TEST-E2E-009 because that trace was observed to contain passenger/driver session tokens; the README says other scenario projects still produce traces with the same tokens. The setup project has a targeted error-context stripping reporter, but this does not sanitize other scenario artifacts. See [Playwright artifact privacy/retention review](./FRONTEND-TRACK1-PLAYWRIGHT-ARTIFACT-RETENTION-REVIEW.md). **A4 remains partially reviewed/open** pending binary artifact and ACL inspection.

### A5 — regression-test gaps

The pinned source tree has 51 Jest test files and 12 Playwright spec files. Eight A5 areas were mapped to current tests and missing assertions: Chat WebSocket, Rating payload/error/retry/readback, waiting-time and price business errors, candidate fallback consistency, passenger completion, simultaneous terminal commands, two-context role synchronization, and reload/account-switch recovery. See [A5 test-gap matrix](./FRONTEND-TRACK1-A5-TEST-GAP-MATRIX.md). **A5 identification is complete; test implementation/execution remains open** and must be performed on an approved implementation branch.

### A3/A6 live-backend boundary

The repository E2E README documents the `gruzvill` test tenant and shared driver/passenger accounts, but the exact backend version and explicit current authorization/scope for a new live run are not pinned in the audit evidence. The shared E2E workflow serializes access because the accounts/backend are shared. No new E2E run was started in this checkpoint. A3 and A6 remain open until the tenant/backend version and account scope are explicitly fixed and the shared-backend queue is clear.
