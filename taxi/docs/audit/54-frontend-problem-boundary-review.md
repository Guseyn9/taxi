# Stage 54 — targeted frontend problem-boundary review

## 1. Scope and baseline

- Repository: `Guseyn9/taxi`
- Branch: `audit/frontend-inventory`
- Starting HEAD: `be6101a72f1d8be9b814025c0653438c845b89b6`
- Source baseline retained from stages 01–50: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Inputs: problem register, observation crosswalk, Stage 53 attribute matrix, and source reports 02, 03, 06, 08, 27, 28, 30 and 35.
- Method: targeted review of the existing source observations and their remediation boundaries. This stage does not claim a fresh build, test run, production deployment inspection, dependency exploit reproduction or backend verification.
- No application source, tests, package manifests, lockfiles, CI workflows or deployment files were changed.

## 2. Decisions

### 2.1 Keep as one problem

| ID | Decision | Reason |
|---|---|---|
| FRP-006 | Keep | API-05/10/11/12 and EXT-03…09 describe one provider-policy/deployment selection cluster, but the reports do not establish which providers/configuration are active in the Morocco pilot. Splitting into provider tickets now would turn unverified deployment assumptions into independent defects. Revisit after the actual pilot provider chain and tenant configuration are pinned. |
| FRP-008 | Keep | API-09, FORM-01, FORM-05 and STATE-05 show truthiness checks rejecting numeric zero at several call sites. The common correction is finite-number/coordinate-presence validation. Preserve all call sites in one regression matrix until evidence shows independent helper contracts or independently owned fixes. |
| FRP-074 | Keep | API-35-01/02/04 are distinct manifestations (Gateway/Redux predicate mismatch, API methods returning resolved envelopes to callers, and a generic mutation thunk that defaults to success). They converge on the same response-envelope classification boundary and should be specified/tested together. API-35-03 remains separate as FRP-120 because it is a two-mutation partial-success lifecycle. |
| FRP-113 | Keep | PUB-30-07 and PILOT-GATE-04 concern one CI artifact lifecycle: capture, sanitization, access and retention. The evidence confirms retention and one trace artifact, not token presence in every artifact. Separate remediation tasks may be created later, but a single security boundary is the correct problem record. |

### 2.2 Split into independently actionable problems

| Previous ID / observation | Decision | Result |
|---|---|---|
| FRP-095 / FILE-27-01 and FILE-27-05 | Split | Registration multi-file MIME validation and profile avatar upload are different inputs, handlers and server-side policies. FRP-095 retains FILE-27-01; FRP-128 owns FILE-27-05. |
| FRP-101 / SUPPLY-28-02…07, 12 | Split | Seven affected packages have distinct dependency paths and can be upgraded/verified independently. FRP-101 is retained as a historical composite alias; FRP-129…135 are package-specific records. Advisory matches remain version-range evidence, not proof of exploitability. |
| FRP-112 / PUB-30-03…06 | Split | UI exposure, backend-mutating emulator capability, non-read-only Check, and incomplete Stop cleanup have distinct controls and closure evidence. FRP-112 retains PUB-30-03; FRP-136…138 represent PUB-30-04…06. |
| FRP-115 / PUB-30-09 and PUB-30-10 | Split | The Agadir mock JSON is loaded by the area-routing path; unused public custom UI assets have a separate reference/ownership question. FRP-115 retains PUB-30-09; FRP-139 owns PUB-30-10. The OSM XML's runtime use remains unverified. |
| FRP-126 / PUB-30-15 | Split | Application name/version disagreement and Node.js setup-documentation mismatch have different owners and closure evidence. FRP-126 retains app identity/version fields; FRP-140 owns the Node documentation mismatch. |
| FRP-126 / BUILD-04 | Reassign | BUILD-04 describes tracked build-metadata mutation, not an identity mismatch. It is grouped with PUB-30-16 under FRP-127, whose build-lifecycle mutation boundary is the same. |

### 2.3 New stable IDs

- FRP-128: avatar upload file-type/size validation.
- FRP-129: webpack-dev-server advisory match.
- FRP-130: PostCSS advisory match.
- FRP-131: minimatch advisory match.
- FRP-132: nested loader-utils advisory match.
- FRP-133: nested cross-spawn advisory match.
- FRP-134: Axios advisory match.
- FRP-135: micromatch advisory match.
- FRP-136: emulator operations mutate backend state.
- FRP-137: emulator Check is not reliably read-only.
- FRP-138: emulator Stop does not guarantee backend drivers offline.
- FRP-139: unused public custom UI assets.
- FRP-140: Node.js setup documentation conflicts with package engine declaration.

No priority was raised or lowered. Existing P0/P1/P2 labels are retained as recorded; they are not independently revalidated by this boundary pass.

## 3. Crosswalk and attribute changes

- The observation crosswalk now maps each split observation to its specific problem ID.
- FRP-101 remains in the register as a historical composite alias; the seven package observations map only to FRP-129…135.
- FRP-095, FRP-112, FRP-115 and FRP-126 retain their original IDs for the retained observation; new IDs own only the split observations.
- BUILD-04 is mapped with PUB-30-16 to FRP-127.
- The Stage 53 attribute matrix is extended from 127 to 140 IDs. Rows for affected composite IDs were corrected to reflect their narrower retained boundaries.
- Source reports 01–50 remain unchanged and remain the evidence authority.

## 4. Explicit limitations

1. FRP-006 cannot be split responsibly until the actual Morocco pilot route/geocoding provider chain, runtime flags and tenant configuration are pinned.
2. FRP-008 is source-confirmed but was not runtime-tested; the Morocco-specific impact is lower than the general geographic correctness issue.
3. FRP-074 describes a response-contract family. The canonical classifier design and endpoint-specific success envelopes still require an explicit contract and tests.
4. FRP-101's advisory matches were recorded in the 2026-11-04 source report. This stage did not refresh the advisory database or run npm audit; current advisory status and patched versions must be checked before remediation.
5. Emulator production reachability, backend authorization and actual residual driver state remain unverified.
6. CI trace contents/access permissions were not exhaustively inspected in this stage.
7. Public mock/asset inclusion in a production deployment and external asset consumers remain unverified.
8. No application source or tests were changed; no remediation tasks were created.

## 5. Verification

- Register, crosswalk and attribute matrix were updated consistently for FRP-128…140.
- Existing IDs were not renumbered or deleted.
- FRP-101 is explicitly marked as a historical composite alias.
- Priorities were not changed.
- Original audit reports 01–50 were not modified.
- No application source, tests, build configuration, package manifest, lockfile, CI workflow or deployment configuration was changed.

## 6. Next stage

The boundary review is complete. The next safe step is to construct a traceable mapping from each active problem ID to one or more proposed fix tasks, without yet changing application source. Keep external/backend-dependent items explicitly gated and retain links to the original observation reports.
