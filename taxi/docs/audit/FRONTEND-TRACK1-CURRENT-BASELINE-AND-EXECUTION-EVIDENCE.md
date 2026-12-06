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
| A2 — run Jest/unit tests, TypeScript and production build against exact SHA | **Open — execution evidence missing.** No suitable repository-connected runner for these three checks was available in this session. No test/build command was executed. |
| A3 — Playwright against a selected tenant | **Open / separate live-backend evidence.** The existing workflow uses shared accounts/backend; no run was triggered as part of this frontend-only checkpoint. |
| A4 — inspect Playwright traces/reports | **Open.** Current artifact contents and access policy were not inspected. |
| A5 — close identified test gaps | **Open.** No tests were added or executed. |
| A6 — no-retry stability pass | **Open.** Requires deterministic isolation and coordination with the shared backend. |

## 5. Safe continuation boundary

- Do not treat the Vercel status context as a fresh Jest, TypeScript or build report.
- Do not trigger the existing live-backend E2E workflows as a substitute for frontend-only checks.
- Do not add a new runner/workflow merely to satisfy the evidence gate. First use an already approved, suitable runner if one becomes available; otherwise record the runner/access dependency explicitly.
- Keep the source baseline pinned. Any future test report must name the exact frontend SHA, Node/npm versions, command, exit code, raw log location and artifact hashes.
- Preserve the separate frontend, backend and integration closure rules.

**Conclusion:** Work-package A1 is current and verified. A2–A6 remain open; no execution result is claimed by this checkpoint.


## 6. A2 execution attempt — local runner unavailable (2026-12-06)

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


## 8. Exact-SHA Actions runner prepared, but no run was created

To remove the local-container limitation, an isolated workflow was added on `audit/frontend-inventory` only:

- Workflow file: `.github/workflows/audit-a2-pinned.yml`.
- Workflow-file commit: `6ea02f76f5811d27258cb472d7d5c1eb5e5ad593`.
- It checks out the immutable target SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf` into a separate `source/` directory, installs Node 24.x and locked dependencies, then runs `npm run test:nix -- --runInBand`, `npx --no-install tsc --noEmit`, and `npm run build:nix`. It records environment identity, raw logs, exit codes, before/after git status and build file hashes as a 30-day Actions artifact.
- It is scoped to pushes changing this workflow on `audit/frontend-inventory`; it does not alter `main`, application source, or invoke shared-backend E2E tests.

After committing the workflow, GitHub reports the workflow definition as active (workflow ID `442853665`), but the commit has **zero associated push runs**, and the branch's Actions run listing is empty. The available GitHub connection exposes read operations for workflow runs and rerun operations for existing runs, but no workflow-dispatch or repository-dispatch action. The local execution container still cannot reach GitHub over DNS. Therefore there is currently no supported way through the available execution interfaces to start this newly prepared workflow.

**A2 remains OPEN.** The workflow is prepared but has not run; no tests, typecheck or build are claimed from it. To start it without changing `main` or opening a PR, a push to `audit/frontend-inventory` from an authenticated Git client with Actions-triggering credentials is required (or an authorized manual workflow dispatch once the workflow is available on the default branch). Once it runs, inspect the run and artifact before changing A2 status.
