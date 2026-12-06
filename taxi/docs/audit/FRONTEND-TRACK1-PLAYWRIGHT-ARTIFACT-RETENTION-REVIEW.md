# Track 1 — Playwright artifact retention and privacy review

Date: 2026-12-06  
Pinned frontend source: `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`  
Scope: source configuration and retained GitHub Actions log metadata; no live E2E run was started.

## 1. Reviewed sources

- `taxi/playwright.config.ts`
- `taxi/e2e/reporters/stripSetupErrorContext.ts`
- `taxi/e2e/auth.setup.ts`
- `taxi/e2e/fixtures/accounts.ts`
- `taxi/e2e/fixtures/taxiApi.ts`
- `.github/workflows/e2e.yml`
- `taxi/e2e/README.md`
- GitHub Actions E2E run #178, run ID `41352348603`, exact source SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.

## 2. Playwright project and capture policy

The pinned configuration defines 13 projects: one `setup` project and 12 scenario projects.

| Capture | Setup | Passenger-driver-flow (TEST-E2E-009) | Other scenario projects |
|---|---|---|---|
| Trace | Off | Off | `retain-on-failure` |
| Screenshot | Off | Default `only-on-failure` | `only-on-failure` |
| Video | Off | Default `retain-on-failure` | `retain-on-failure` |
| CI retries | `retries: 1` globally | Same | Same |

The setup project enters through the real login form. Its trace/screenshot/video capture is disabled. The custom reporter `stripSetupErrorContext.ts` removes the setup project's `error-context` attachment from the shared result before HTML/JSON reporters see it and deletes the file. The login helper logs only field lengths and form messages, not the entered values.

TEST-E2E-009 has trace disabled intentionally. The source comment records that its trace archive was observed to contain passenger and driver session tokens in requests, response bodies and page snapshots. The README explicitly notes that the other projects still write traces and that those artifacts contain the same session tokens; this is an acknowledged unresolved privacy issue, not merely a theoretical concern.

The custom reporter protects only the `setup` project's `error-context`. It does not redact traces, screenshots, videos or error-context attachments for the other scenario projects. The README's statement that tokens, passwords, cookies and `auth_hash` are absent from console output must not be interpreted as proof that those values are absent from trace archives.

## 3. Artifact retention and retry behavior

The E2E workflow uploads both `taxi/playwright-report/` and `taxi/e2e-results/` on every outcome, using `actions/upload-artifact@v4` with `retention-days: 7`. The Playwright config uses one worker and enables one retry in CI. Trace/video capture is failure-based, so an initial failed attempt that passes on retry can still leave diagnostic files in the uploaded artifact.

### Historical run #178

- Run ID: `41352348603`.
- Source SHA: exact pinned baseline `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- Runner Node: `v24.22.1`.
- Final summary: `19 passed`, `2 flaky`, run conclusion `success`.
- The log shows retry #1 for `offer-passenger-cancel` and `trip-finish`; both had screenshots, `error-context.md` and trace ZIP attachments in the failed-attempt output.
- The log also contains `TEST-E2E-010 cleanup failed: orderId=19184: отмена заказа 19184: wrong booking state`, while a separate final result line reports order `19183` cleanup confirmed. A green run therefore did not mean every cleanup diagnostic was clean.
- Upload log: 34 files, 20,536,179 bytes; artifact ID `13103060100`; artifact ZIP digest `bd000e4057edc53bfa68e273ca9b71d4114b9139383ae0ba0a68a7e492ed2a02`.

The artifact is no longer available: the workflow's seven-day retention window elapsed; the current Actions artifact listing returns no artifact for run #178 and a direct download attempt returns HTTP 404. The historical job log is still readable, but it does not expose the ZIP contents. Consequently the actual trace/report files, screenshots and error-context snapshots cannot be inspected now.

## 4. Privacy and evidence assessment

**Source-confirmed:**
1. Session tokens are stored by the application in `localStorage['state.user.tokens']` and are persisted into Playwright `storageState` files after real login.
2. At least one scenario trace was directly observed by the project authors to contain passenger and driver session tokens. Trace capture was disabled for TEST-E2E-009 as a result.
3. The pinned config still enables failure traces for the other scenario projects, and the README acknowledges that these traces contain the same tokens.
4. Setup login snapshots receive a specific mitigation; equivalent trace/error-context redaction is not applied to other projects.
5. CI artifacts are uploaded automatically and retained for seven days. Retries can produce retained artifacts even when the final test result is green.

**Historical-run confirmed:**
- Run #178 produced two flaky retries and uploaded failure diagnostics including trace ZIPs, screenshots and error-context files.
- The exact artifact archive is expired, so no claim is made that its binary contents were independently inspected in this review.

**Not established:**
- Whether each trace from run #178 actually contained a live/reusable token, which requests/responses carried it, or whether any token was accessed by an unauthorized party.
- Whether the uploaded HTML/JSON reports or screenshots contained personal contact/address data.
- Whether artifact download permissions were restricted to the intended repository/team members; repository artifact ACLs were not independently tested.
- Whether any currently retained artifact still exists for another run.

## 5. Closure decision

**A4 remains OPEN / partially reviewed.** Source configuration and historical log metadata establish a concrete trace-token exposure path for scenario projects other than TEST-E2E-009. The binary artifact review, per-project trace inspection, authorization review and retention verification cannot be completed because run #178's seven-day artifact expired.

No application source, test, workflow or secret was changed in this review. No E2E workflow was triggered; the shared live backend and its test accounts were not touched.

Next evidence required:
1. Obtain a new, explicitly authorized E2E run on the selected isolated tenant and inspect its artifacts before their seven-day expiry.
2. Ensure authenticated traces are either disabled or sanitized before upload for every project; do not infer that console-log redaction protects trace archives.
3. Inspect HTML/JSON, error-context, screenshots, videos and traces for tokens, cookies, auth hashes, account identifiers, passenger contact/address data and request/response bodies.
4. Verify who can download artifacts and confirm deletion/expiry behavior.
5. Record no-retry results separately; a retry-passing test is still flaky evidence.
