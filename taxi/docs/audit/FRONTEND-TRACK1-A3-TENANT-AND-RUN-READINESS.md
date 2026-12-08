# A3 — tenant identity, backend target and execution authorization checkpoint

**Updated:** 2026-12-08  
**Status:** PREPARATION RECORDED; E2E NOT STARTED

## 1. Pinned frontend identity

- Repository: `Guseyn9/taxi`
- Audit branch: `audit/frontend-inventory`
- Audit branch HEAD checked before this update: `23b04b375e0c72d20c1b58fb12810f71e9a7a2df`
- Immutable frontend source baseline for the E2E suite: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- The audit branch's recent commit is documentation-only; it does not change the frontend baseline.

## 2. Backend/tenant facts found in repository

The pinned repository's `taxi/e2e/README.md` and `taxi/playwright.config.ts` explicitly identify:

- Tenant/configuration label: `gruzvill`.
- API base URL: `https://ibronevik.ru/taxi/c/gruzvill/api/v1`.
- The E2E suite targets a **live backend**, not a mock backend.
- The suite uses existing real test accounts supplied through environment variables or the ignored local file `taxi/.env.e2e.local`.
- Roles/account slots: one driver, a second distinct driver for voting/selected-offer scenarios, and one passenger. The second driver is not required by every project.
- The E2E fixtures state that these are the same gruzvill test accounts used by `driver-emulator/config.json`; account secrets are not stored in `taxi/e2e/fixtures/accounts.ts`.
- The suite performs real order and lifecycle operations. API calls are used for setup/readback/cleanup in addition to UI actions; this is not a read-only health check.
- Playwright is configured for one worker and no full parallelism because scenarios share driver/account state. Local retries default to 0; CI retries default to 1.
- The existing `.github/workflows/e2e.yml` uses a shared-backend queue and runs on pull requests and pushes to `main`; it does not declare `workflow_dispatch`. Pushing audit documentation is not an approved/manual A3 dispatch path.

## 3. User authorization

On 2026-12-08 the repository owner explicitly authorized proceeding with the documented shared E2E test accounts. This records permission to use the documented test-account scope for A3; it does not identify or reveal account credentials and does not convert the live tenant into an isolated sandbox.

## 4. Version identity still missing

The repository identifies the API endpoint and tenant label but does **not** identify the backend deployment's immutable version (commit, release/tag, build ID or deployment ID). No such version identifier is present in the inspected E2E README/configuration. The endpoint path is not a backend version.

An additional read-only retrieval attempt was made against the documented API base URL. The retrieval layer reported the URL as inaccessible and returned no response body or headers; this is not evidence that the API itself is down and does not provide a runtime fingerprint. Therefore no backend version is claimed.

## 5. Execution decision

A3 remains **NOT STARTED**. Before running the live suite, record one of:

1. backend commit/release/build/deployment ID supplied by the backend operator; or
2. a documented, read-only runtime version/fingerprint response from the target API, including retrieval time and response evidence.

Also record the agreed run window/queue turn and the exact enabled Playwright projects. Do not put account identifiers, passwords, tokens, cookies or session-state files in this report or in CI artifacts.

Once backend version identity is available, run the suite against the immutable frontend SHA above, through the existing shared-backend queue, and record the run ID, attempt, projects, retry policy, test-account role slots (not credentials), cleanup/readback results and artifact review. Do not run parallel/manual local E2E outside that queue.

## 6. Source references

- [E2E README](../e2e/README.md)
- [Playwright configuration](../playwright.config.ts)
- [Account fixture implementation](../e2e/fixtures/accounts.ts)
- [Shared-backend E2E workflow](../../.github/workflows/e2e.yml)
- [Frontend execution checkpoint](./FRONTEND-TRACK1-CURRENT-BASELINE-AND-EXECUTION-EVIDENCE.md)
