# Track 1 — frontend test-coverage reconciliation follow-up

## Scope

This note continues the independent frontend audit. It reconciles selected test-coverage claims against the test files present in the pinned source tree and the existing audit reports. It does not execute tests, change application code, or claim runtime closure.

- Repository: `Guseyn9/taxi`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Inspected documentation checkpoint: `ab300270faccbcb188e12136efd961a4698da260`

## 1. Test inventory at the pinned source baseline

The recursive Git tree contains:

- 51 source unit-test files under `taxi/src` matching `*.test.*` / `*.spec.*` (corrected against the pinned recursive tree and A2 run #5);
- 12 Playwright spec files under `taxi/e2e`;
- `src/setupTests.js` and `src/testGlobals.d.ts` are test support files, not test cases.

These are file counts only. They do not establish test count, assertion quality, execution success, or coverage percentage.

## 2. Prior coverage statements reconciled

| Prior report | Claim checked | Result |
|---|---|---|
| Stage 15 | Passenger SOS has unit and browser/backend coverage; Chat lifecycle and Rating submission have no comparable dedicated tests | Consistent with the current test tree and the listed test files. No Chat-specific or Rating-specific test file is present. |
| Stage 16 | Passenger cancel and candidate-selection happy paths have E2E coverage; release-candidate, waiting-time extension and customer-price mutation lack dedicated end-to-end action/readback scenarios | No contrary E2E spec is present in the 12-file suite. The existing specs cover the broader order modes and cancellation flows, not each listed mutation path. |
| Stage 43 | A dedicated `src/tools/driverCapacity.test.ts` exists; important multi-car and malformed-capacity branches remain uncovered | Confirmed: the test file exists in the pinned tree. Its existence does not establish the untested integration branches described in Stage 43. |
| Stage 44 | No dedicated tests for `calculateFinalPrice`, formula parsing, hostile input rejection or execution safety | Repository search finds the helper and its modal consumers, but no test-source match for `calculateFinalPrice`. The dedicated regression gap remains. |
| Stage 45 | Runtime tenant-config selection and dynamic HTML trust-boundary tests are required; no test execution was performed | The current source test inventory has no dedicated test file for the config selector, JSONForm HTML sink, or Sandbox import/render boundary. This is a source-inventory observation, not proof that no generic test touches those components. |

## 3. Important evidence distinction

The source tree and historical reports support the existence of tests and the boundaries they describe. They do not support a current pass/fail statement for Jest, TypeScript, production build, or Playwright.

The latest exact-baseline execution evidence already recorded in Stage 31 remains:

- Playwright run #178 on the pinned `main` SHA: 19 passed and 2 flaky retries;
- Jest: not rerun on the pinned SHA;
- TypeScript: not rerun on the pinned SHA;
- production build: not run on the pinned SHA.

Stage 09's 21/21 Playwright run #175 is a separate historical run on the PR head that was subsequently merged. It must not be merged with run #178 into a single 21/21 current-main claim.

## 4. Classification outcome

The reviewed coverage claims fall into four distinct classes:

1. **Existing meaningful coverage:** Passenger SOS; driver capacity helper; selected order-mode and lifecycle E2E paths.
2. **Test gaps around implemented behavior:** Chat WebSocket lifecycle; Rating payload/error/readback; passenger release-candidate, waiting-time and customer-price mutations; pricing formula safety.
3. **Cross-layer or operational evidence gaps:** backend PIN authority, Offer classification contract, tenant configuration, deployment headers, artifact confidentiality and live-device behavior. Frontend tests alone cannot close these.
4. **Execution evidence gaps:** current-baseline Jest, TypeScript and production build remain unexecuted; Playwright run #178 passed with retries and is not a clean no-retry stability result.

No priorities or FRP identities are changed by this reconciliation.

## 5. Limitations and next work

- This is a targeted reconciliation of the named reports, not a line-by-line audit of every assertion in all 50 unit-test files.
- No tests or builds were executed.
- No application source, tests, workflow, deployment configuration, or existing audit register was changed.
- No implementation owner is inferred or assigned.

Continue Track 1 by reconciling the remaining source findings and their evidence boundaries, then complete the frontend-only security/public-surface and browser-delivery review. Keep backend and deployment claims explicitly deferred to their own audit tracks.


## 6. Execution-evidence addendum — 2026-12-06

Sections 3–5 above are the original source-coverage reconciliation checkpoint. Their statements that pinned-baseline Jest, TypeScript and production build had not been rerun are superseded by the successful exact-SHA execution in [the current baseline/execution checkpoint](./FRONTEND-TRACK1-CURRENT-BASELINE-AND-EXECUTION-EVIDENCE.md#9-a2-completed--exact-pinned-source-execution-evidence-2026-12-06): Jest 51 suites / 412 tests passed, `tsc --noEmit` exit 0, and the Vercel-configured production build exit 0 on `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.

The source-coverage conclusions in this report remain unchanged: passing the existing suite does not close the feature-level gaps identified here or in the A5 test-gap matrix. New regression tests remain to be implemented and executed on an approved implementation branch.
