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
