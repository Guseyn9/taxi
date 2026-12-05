# Stage 51 — frontend problem extraction and initial normalization

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch before this stage: `audit/frontend-inventory@00f2192b65be5482e457f09fa5d5c64447666feb`
- Scope: read existing audit reports and control documents; extract and normalize problem candidates only.
- No application source, tests, build files or runtime configuration were changed.
- Original reports 01–50 and the existing closure matrix are preserved unchanged.

## 1. Recovery checks

The branch HEAD matched the stage-50 control SHA. The audit folder contained exactly 50 numbered reports (01–50), no missing or duplicate report numbers, and the three existing control documents. No later branch changes were found after the stage-50 checkpoint.

The following documents were treated as existing authoritative inputs, not recreated:
- `README.md` — report index and chronology;
- `FRONTEND-CLOSURE-MATRIX.md` — consolidated P0/P1/P2 and closure evidence;
- `CONTINUATION-PLAN.md` — remaining evidence and acceptance work;
- reports 01–50, including the 68-item QA reconciliation in report 10.

## 2. Existing work reused

The following work was already present and has not been duplicated:
- Source inventory, API register, form and action tracing.
- Passenger/Driver lifecycle, state, polling, reload and account-isolation analysis.
- Security, upload, dependency, deployment and public-artifact findings.
- Stage 10 crosswalk of 68 QA registry entries to the pinned main baseline.
- Stage 34 Legacy/FSM transport ownership matrix.
- Stage 43 test-coverage reconciliation.
- Stage 50 documentation completeness and closure-matrix reconciliation.
- Consolidated P0/P1/P2 closure matrix.

## 3. Normalization performed

Two new documents were added:

1. `FRONTEND-PROBLEM-REGISTER.md` — stable IDs `FRP-001…FRP-118` for candidate independent problems, architecture/contract dependencies and evidence gates.
2. `FRONTEND-OBSERVATION-MAP.md` — traceable mapping from report-level observation IDs/sections to the candidate problem IDs.

The register keeps problem candidates separate from:
- source observations;
- functional/technical groups (not yet finalized);
- remediation tasks (not created in this stage);
- test/deployment evidence gaps;
- backend dependencies.

The crosswalk reuses original finding IDs where they exist. Where a report has no stable finding ID, it references the report and the specific section/subject. It does not invent a QA ID or backend problem ID.

## 4. Duplicate and boundary decisions

The following duplicate observations were consolidated provisionally:
- Map Finish false-success/navigation path: FLOW-01, PI-07, TERM-24-04 and UI-37-01 → FRP-027.
- Stale detail-vs-collection order projection: STATE-01/02, SYNC-23-03 and UI-38-03 → FRP-034.
- Rating modal closes before response: FLOW-08 and UI-37-03 → FRP-033.
- Passenger phone crossing accounts: FORM-06, PASS-21-01 and UI-39-04 → FRP-014.
- Zero-coordinate truthiness: API-09, FORM-01, FORM-05 and STATE-05 → FRP-008.

The following were deliberately **not** merged:
- Rating payload omission vs premature modal close (FRP-032 vs FRP-033).
- Candidate fallback falsely presenting selection vs component resolver disagreement vs local-storage lifetime (FRP-041, FRP-042, FRP-043).
- Shared FSM token in browser bundle vs WebSocket query token vs localStorage token vs authentication logging (FRP-052, FRP-053, FRP-051, FRP-054).
- HTML sink vs executable remote tenant JavaScript (FRP-056 vs FRP-057).
- Frontend GPS acquisition/transmission vs backend location persistence/dispatch (FRP-090…FRP-094).
- Boarding PIN authority vs Offer classification (FRP-064 vs FRP-065).

These are initial boundaries. They must be revisited only when a concrete shared root cause or common remediation boundary is demonstrated.

## 5. Priority and evidence handling

- P0 was retained only for the existing stage-32 boarding PIN / Offer contract gates, stage-33 Morocco currency gate, shared browser FSM token and production emulator credential/control gates where already identified in the closure matrix.
- P1/P2 labels are retained where the closure matrix or source report explicitly supports them.
- Other candidates are marked “not individually normalized”; no priority was invented.
- A source-confirmed behavior is not described as a reproduced production incident.
- A missing test is recorded as an evidence gap, not as proof of a functional defect.
- Backend and deployment dependencies remain separate candidate problems with deferred ownership; no backend IDs or artificial backend-operation links were created.

## 6. Result and limitations

The initial register contains 118 candidate records. It is deliberately broader than the final independent-problem count: some entries may later be split, merged, reclassified as product decisions, or downgraded to evidence gaps after the source-level observation map is reviewed in detail.

The model is not yet complete. Several records still need:
- exact user operation and affected roles;
- normalized cause/mechanism and impact;
- evidence confidence in a uniform vocabulary;
- explicit dependencies and links to related problems;
- confirmed functional/technical group;
- a remediation proposal with a measurable closure test;
- a decision whether the item is a defect, architecture constraint, product-contract question or evidence gap.

No remediation backlog has been created because the problem boundaries are not yet approved. No problem is marked fixed or closed.

## 7. Next stage

**Stage 52 — validate problem boundaries and complete the observation crosswalk.**

Work should focus on:
1. Reviewing the candidate register in functional clusters, not re-reading all 50 reports indiscriminately.
2. Verifying each proposed merge/split against the source observation and mechanism.
3. Completing the uniform attributes for each accepted problem.
4. Marking product decisions and evidence gaps separately from defects.
5. Creating functional/technical groups only after problem boundaries stabilize.
6. Preserving the current P0/P1/P2 decisions unless new source evidence justifies a documented change.

Only after stage 52 should a separate remediation-task backlog be generated.
