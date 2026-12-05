# Stage 52 — validate problem boundaries and complete the observation crosswalk

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Branch: `audit/frontend-inventory`
- Starting HEAD: `1e211e1cdacf85699251a9747e6dd5cb45103980`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Inputs: Stage 51 register/crosswalk/report, closure matrix and source reports needed to verify disputed boundaries.
- No application source, tests, build configuration or runtime files were changed.

## 1. Recovery and integrity correction

The actual register contains 118 continuous original IDs, `FRP-001…FRP-118`. The Stage 51 report correctly stated 118, but the register header incorrectly stated `FRP-001…FRP-101`. The header is corrected.

The observation map had one compressed range row for `FRP-085…089`. This was not a missing-observation defect: all five records existed in the register and were represented by the range. The row is expanded into five explicit mappings.

The initial 118 IDs are retained. Nine additional IDs (`FRP-119…FRP-127`) are added where source reports demonstrate independently failing mechanisms or independently actionable controls. Existing composite IDs are retained as aliases where needed; no old ID is renumbered or silently deleted.

## 2. Boundary decisions verified against source reports

### 2.1 Lifecycle surface overlap vs shared mutation locking

- `FRP-030` now represents `FLOW-04`: separate lifecycle handlers across the detailed Order page, map primary action and CardModal. This is an architecture/behavior-consistency boundary.
- `FRP-119` represents `FLOW-05` and `TERM-24-02/03`: local pending guards differ by surface and are not one shared cross-surface lock. Backend atomicity/idempotency remains separate.
- The split is justified because duplicated lifecycle implementation and absent shared mutation locking can be corrected and tested independently.

### 2.2 Response classification vs partial success

- `FRP-074` retains `API-35-01/02/04`: response classifiers disagree, some API methods rely on callers to detect business errors, and a generic mutation thunk can classify any resolved value as success.
- `FRP-120` isolates `API-35-03`: order creation may succeed while a separate Voting confirmation mutation fails and its error is suppressed. This is a partial-success/reconciliation contract, not merely a response-classifier defect.

### 2.3 Supply-chain governance observations

The original `FRP-103` grouped four unrelated governance mechanisms. It remains as a historical alias and is split into:
- `FRP-121`: vendored package provenance/ownership (`SUPPLY-28-08`);
- `FRP-122`: alternate manifest-like `package_fixed.json` (`SUPPLY-28-09`);
- `FRP-123`: dependency install-script review (`SUPPLY-28-10`);
- `FRP-124`: incomplete license metadata (`SUPPLY-28-11`).

These have different owners, evidence requirements and remediation paths. No claim is made that all install scripts execute in the production build.

### 2.4 Public artifact exposure vs preventive ignore rule

- `FRP-114` covers internal reports/configuration present under the public directory (`PUB-30-08`).
- `FRP-125` isolates missing explicit environment-file ignore rules (`PUB-30-17`). The source report does not establish that a production environment file is currently tracked.
- These are separate: one is an existing public-output inventory issue; the other is a preventive repository control gap.

### 2.5 Release identity vs build mutation

- `FRP-117` covers the Create React App identity remaining in the web manifest (`PUB-30-11`).
- `FRP-126` covers inconsistent project/version metadata (`BUILD-04`, `PUB-30-15`).
- `FRP-127` covers build lifecycle hooks mutating tracked version metadata (`PUB-30-16`).
- These are independently verifiable and have different closure tests.

## 3. Boundaries deliberately not merged

- `FRP-014` passenger phone persistence and `FRP-038` account-boundary domain-state reset remain separate.
- `FRP-027` Map Finish false-success remains one repeated failure path across four reports.
- `FRP-032` rating payload omission and `FRP-033` premature modal close remain separate.
- `FRP-041/042/043` remain separate: false local selection, inconsistent selected-driver resolver, and local-storage lifecycle.
- `FRP-051…054` remain separate credential exposure mechanisms.
- `FRP-056` HTML sink and `FRP-057` executable remote tenant JS remain separate trust boundaries.
- `FRP-064` boarding PIN authority and `FRP-065` Offer classification remain separate backend contract blockers.
- `FRP-090…094` continue to distinguish frontend GPS acquisition/transmission from backend persistence/dispatch evidence.

## 4. Items not split yet

These remain composite or broad candidates and require additional observation-level review before a final problem count is asserted:

- `FRP-006`: route/geocoding provider resilience combines distinct providers and call sites. Split only after each provider/call path is assigned its own failure mode and pilot reachability.
- `FRP-008`: multiple call sites share the same zero-coordinate truthiness mechanism; retain as one mechanism unless source review proves independent fixes.
- `FRP-074`: API-35-01/02/04 remain one response-classification family; endpoint-specific exceptions may require finer separation.
- `FRP-095`: multiple upload controls have distinct validation gaps; verify whether a shared validation boundary exists before merging or splitting further.
- `FRP-109`: analytics monkey-patching and selective URL filtering are treated as one integration mechanism; do not describe it as a general external-traffic blocker.
- `FRP-115`: mock map data and unused assets may be separate cleanup tasks, but current register classifies them as a public asset inventory/ownership review.
- `FRP-126`: project/version metadata inconsistency remains a family until exact fields and authoritative release source are reconciled.

These are explicit unresolved boundaries, not closed findings.

## 5. Crosswalk result

- All 118 original IDs are retained.
- Five car consistency observations `UI-40-01…05` now map to five explicit IDs `FRP-085…089`, not a compressed range.
- The split observations are individually mapped to `FRP-119…127`.
- Composite historical IDs `FRP-103` remains an alias to `FRP-121…124`; `FRP-114` and `FRP-117` now retain only their narrower surviving observation.
- The crosswalk remains traceable to original reports and does not replace them.

## 6. Priority, confidence and ownership

- Existing P0/P1/P2 assignments were not changed.
- New IDs inherit only the source priority or track label already present in the corresponding source/register row; conditional labels remain conditional.
- Source-confirmed means the mechanism was found in the pinned source, not that a production incident was reproduced.
- Backend, tenant, deployment and device evidence gaps remain explicitly deferred. No backend problem IDs are invented.
- Product semantics and evidence gaps are not reclassified as confirmed defects.

## 7. Limitations and next stage

Stage 52 validates several important boundaries and makes the observation map explicit, but it does not claim that every candidate has a fully normalized role, user operation, impact, root cause, confidence, dependency and measurable closure test. That remaining schema normalization is the next classification pass.

No remediation backlog is created. No application source is changed. No problem is marked fixed or closed.

**Next: Stage 53 — normalize candidate attributes and resolve the remaining broad/composite boundaries, without changing priority absent new evidence.**
