# Stage 59 — pilot go/no-go prioritization and operational observability

## 1. Purpose

The audit objective is now pilot-oriented:

1. Identify defects and evidence gaps that make a real pilot unsafe or operationally non-viable.
2. Identify defects that can remain open only when the affected feature is excluded, a verified workaround exists, and occurrence/impact can be observed.
3. Establish a minimal event model and operating loop so accepted residual problems are prioritized by their real effect on pilot success.

This stage does not attempt to close all 138 active FRPs before pilot. It does not change their original P0/P1/P2 labels, evidence grades, FRP identities or source baseline. It adds a separate **pilot admission disposition**.

- Repository: `Guseyn9/taxi`
- Audit branch: `audit/frontend-inventory`
- Application baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Inputs: problem register/attribute matrix, 44-task map, 84 child tickets, closure matrix, A5 test-gap matrix, existing logging implementation.
- No application code or tests are changed in this stage.

## 2. Pilot disposition vocabulary

| Disposition | Meaning | Admission rule |
|---|---|---|
| **NO-GO** | A single occurrence can compromise safety, identity/authorization, order integrity, a materially incorrect fare, or make a core journey falsely appear successful. | Close the defect or produce authoritative external evidence that the unsafe path is impossible in the pilot deployment. A workaround must be enforceable, not merely documented. |
| **CONDITIONAL NO-GO** | The problem blocks only a specific mode, action, user group, data path or deployment configuration. | Either close it, or remove that capability from the pilot and prove it is not reachable. |
| **PILOT + MONITOR** | The core order can still be completed correctly; the problem is detectable, recoverable and has a controlled manual fallback. | Instrument the event, collect a denominator, name an operational response and review at least once per operating day. |
| **OUT OF PILOT SCOPE** | The capability is not required for the pilot. | Hide/disable it and verify it cannot be entered accidentally. Do not count it as fixed. |
| **DEFERRED HARDENING** | Hygiene, scale or developer-experience issue with no established critical pilot path. | Keep it in backlog; re-evaluate if exposure, frequency or impact changes. |

A source priority (P0/P1/P2) is not the pilot disposition. A P2 issue can become NO-GO if it affects a core live operation; a P1 issue can be OUT OF PILOT SCOPE if its feature is genuinely disabled and isolated.

## 3. Scope facts and unresolved pilot choices

### 3.1 Working pilot assumptions carried forward

Pilot settlement is **cash only**. The amount is determined either by the driver's offline in-car meter or by an oral agreement between passenger and driver at boarding. The app is not the settlement authority; online payment, app fare calculation, fare display consistency, payment confirmation and post-trip settlement are not pilot admission gates. A disagreement about the amount can be resolved by the parties and logged as an operational observation. Do not block pilot on FRP-066…072 solely because the app does not calculate or reconcile the final fare. Preserve the separate requirement that any Offer amount/terms used to select or accept a driver before pickup are represented correctly; that is an order-selection contract, not fare settlement.

### 3.2 Confirmed pilot scope: order modes

The pilot includes **all three order modes: Standard, Voting and Offer**.

Voting is not an optional or experimental feature for this pilot. It is critical to the product's success and reflects the principal offline method currently used by the target audience for urban trips. Therefore:

- Voting must remain enabled and be tested as a first-class production path.
- No pilot admission argument may rely on disabling Voting or routing it through a synthetic/demo success path.
- Defects in Voting order creation, candidate/driver selection, offer/acceptance and authoritative assignment before passenger pickup are launch blockers when they can lose, misroute or falsely confirm the order.
- The arrival/boarding-code registration step is after the critical order-selection flow. Under this pilot's explicit manual fallback, failure to register or validate that code is PILOT + MONITOR, not a launch blocker, provided the passenger and driver can verify the ride and agree verbally to proceed.
- Voting telemetry must distinguish order creation, candidate/driver selection, follow-up confirmation, authoritative assignment, arrival and optional boarding-code registration. Creation success must never be conflated with confirmation/assignment success.
- Standard and Offer are also in scope; their classification, create/accept/assign and lifecycle paths must be validated independently. A shared UI or API path does not prove equivalent mode behavior.

### 3.3 Remaining scope choices not yet pinned in the audit evidence

The current audit documents do not establish a single signed pilot profile for:

- whether driver self-registration/document upload is exposed, or drivers are pre-onboarded;
- whether GPS dispatch is fully automatic or a supervised/manual dispatch fallback is allowed;
- whether Chat, Rating, history, waiting-time extension and SOS are enabled in the first cohort;
- whether each driver uses a dedicated device/account or devices are shared.

All three order modes are confirmed in scope. The remaining choices above are still unresolved; do not silently assume that an optional feature is in scope or that an unsafe path is absent.

## 4. Initial pilot admission gates

These are the first-order gates derived from the existing source reports and closure matrix. The FRP list is traceability, not a new root-cause assertion.

| Gate | Problems / FRPs | Initial disposition | What must be true before real orders |
|---|---|---|---|
| Server authority and identity | FRP-028, FRP-038, FRP-051, FRP-052, FRP-055 | **NO-GO for unproven server authority; conditional for client/session controls** | Protected operations must be authorized server-side for the authenticated user/role. A shared privileged browser bearer token is NO-GO if shipped/usable. Account-boundary reset is NO-GO where devices/accounts are shared. FRP-051 localStorage token storage and FRP-055 client route guards are not by themselves proof of a server bypass; assess token scope/lifetime/XSS exposure and verify server authorization separately. |
| Pre-pickup order integrity and assignment | FRP-065; FRP-020…023; FRP-120 | **NO-GO for wrong/missing order, mode or driver assignment before pickup** | Standard, Voting and Offer must create, classify, expose and assign orders correctly. Voting candidate selection and follow-up confirmation must not report success if the authoritative order/driver assignment failed. FRP-065 Offer classification must preserve the intended Offer terms needed for driver selection. This gate ends when the passenger is physically collected; it does not require post-boarding PIN registration or trip-state bookkeeping to be perfect. |
| Arrival and boarding-code registration | FRP-064, FRP-073, FRP-003 synthetic arrival/code-confirmation path | **PILOT + MONITOR under the agreed verbal fallback** | Boarding-code validation/registration is not the pilot's proof-of-payment or mandatory authorization mechanism. A missing, rejected or unrecorded code may be resolved verbally by passenger and driver once they are together. Log the attempt, response class and whether the ride proceeded; never log the code itself. Do not claim the backend verified a code when it did not. A wrong-person/cross-order assignment or safety/authorization breach remains a separate NO-GO. |
| Order-mode classification | FRP-065, plus FRP-020…023 and FRP-120 where applicable | **NO-GO — Standard, Voting and Offer all in scope** | A canonical backend field/enum must identify each mode consistently across create, list, assignment and lifecycle paths. Verify Standard, Voting and Offer independently. Voting creation and follow-up confirmation are separate outcomes; failed confirmation cannot be reported as fully successful. No mode may be disabled to bypass its gate. |
| Pre-pickup command and state integrity | Relevant portions of FRP-026, FRP-030, FRP-031, FRP-035, FRP-036, FRP-074, FRP-076, FRP-078…084, FRP-119 | **NO-GO only where order creation, acceptance, assignment or pickup coordination is affected** | Before pickup, commands must not falsely report that an order was accepted/assigned or release the wrong driver/order. Timeouts and duplicate commands must be reconciled before retrying. After physical pickup, finish/cancel/start-state bookkeeping failures are PILOT + MONITOR under the agreed verbal fallback, unless they create a safety, authorization, cross-order or data-isolation issue. FRP-024/027 post-trip finish defects are not launch blockers solely because app state fails to update. |
| Order state and selection consistency | FRP-034, FRP-039, FRP-041…043 | **NO-GO where wrong assignment/state can be shown; otherwise conditional** | Passenger and Driver see the same authoritative order/driver state. A local candidate or stale snapshot is never represented as confirmed assignment. Reload/reconnect recovers the active order or provides a safe operator recovery path. |
| Location and dispatch | FRP-002, FRP-004, FRP-005, FRP-008, FRP-012, FRP-090…094 | **NO-GO if automated dispatch depends on these paths** | Verify the actual shipped non-emulator GPS publisher on a physical device, freshness/accuracy handling, correct trip/identity scoping and live route/provider selection. No active location/credential path may use plaintext HTTP. If a supervised manual dispatch/location procedure is accepted instead, disable the unverified automated behavior and test the fallback. |
| Fare calculation and settlement | FRP-066…072 | **PILOT + MONITOR / DEFERRED for app fare logic** | Settlement is cash-only by offline in-car meter or oral agreement at boarding. The app is not the settlement authority; app calculation, display, rounding and post-trip reconciliation defects do not block pilot. Log fare-related complaints/discrepancies and fix by observed impact/resource. If an Offer amount is shown before pickup and influences driver selection, its order terms remain covered by the pre-pickup order-integrity gate above. |
| Production credentials and emulator isolation | FRP-007, FRP-052…054, FRP-063, FRP-111, FRP-112, FRP-136…138 | **NO-GO until production boundary is proved** | Rotate/revoke exposed credentials where valid; no shared privileged token is shipped; emulator UI/modules and mutation paths are absent from production or protected by server-enforced environment/role authorization. Emulator Check must not mutate real data; Stop/crash must not leave live drivers online. A public, restricted, read-only map key is not automatically equivalent to a privileged bearer token; verify its scope and quota. |
| Executable configuration and input trust | FRP-056…059, FRP-060…061 | **NO-GO if untrusted values can reach execution/HTML sinks; otherwise conditional** | Tenant/API-controlled content cannot execute arbitrary JS or inject active HTML. Formula evaluation uses a constrained grammar. Malformed auth/referral input cannot prevent the application from starting. Establish who can publish tenant values and inspect the actual pilot configuration. |
| Uploads and onboarding | FRP-015…019, FRP-095…100, FRP-128 | **CONDITIONAL NO-GO** | If self-registration or document upload is enabled, validate every file, enforce limits, verify response IDs and prove server-side content validation/private ACL. If the pilot uses manually pre-approved drivers, disable public registration/upload paths and record the manual onboarding procedure. |
| Production delivery and public exposure | FRP-105…110, FRP-113…115, FRP-125 | **Evidence gate / conditional NO-GO** | Inspect the actual deployed artifact, effective headers/cache/CORS, public files and retained CI traces. Any exposed secret, private document or sensitive operational report is NO-GO until contained. Build success alone is not deployed-artifact evidence. |

### 4.1 Explicitly eligible for pilot with a controlled fallback

The following are candidates for **PILOT + MONITOR** or **OUT OF PILOT SCOPE**, not automatic launch blockers, provided the feature is hidden/disabled or the fallback is verified:

| Problems / FRPs | Pilot condition / fallback | Required observation |
|---|---|---|
| FRP-032, FRP-033, FRP-046 — Rating payload, modal lifecycle, idempotency/readback | Defer Rating if it is not required for the first cohort; do not present a failed submission as successful. | Rating requested/submitted/rejected, result known/unknown, retry count, durable readback status if enabled. |
| FRP-045 — Passenger history/archive consumer | May be deferred if support staff can retrieve the authoritative order record by order ID. | History lookup failures and support-assisted recoveries. |
| FRP-049, FRP-077 — Chat transport and concurrent message modal | May be deferred only if a tested phone/WhatsApp/dispatcher fallback is provided and the broken Chat control is not presented as working. | Contact fallback used, failed contact attempts, time to reach driver/passenger. |
| FRP-044 — Waiting-time mutation business-error handling | Disable the waiting-time extension action until endpoint semantics are verified. | Attempted action, HTTP status, business result, displayed state after readback. |
| FRP-040, FRP-085…089 — Multi-car/capacity reconciliation | Restrict the pilot to one verified active vehicle per driver if this restriction is enforceable. | Active vehicle ID, capacity used, capacity mismatch/rejected order. |
| FRP-066…072 — App fare calculation/display and tenant fare defaults | App fare calculation/settlement is not used as the pilot authority. Keep the offline meter or oral agreement as the settlement process; do not block launch on app amount/rounding defects. If an Offer amount/term affects pre-pickup driver selection, verify that specific order term separately. | Log fare-related complaints/discrepancies and whether the parties resolved them; do not require exact amounts or meter-to-app reconciliation. |
| FRP-018, FRP-019 and registration-specific upload items | Manually onboard drivers and verify documents outside the public app if self-registration is disabled. | Manual onboarding checklist and any accidental entry into the disabled flow. |
| FRP-016, FRP-017, FRP-023, FRP-029 and other product/API decision items | Do not expose behavior whose intended semantics have not been approved. | Count attempts to enter unsupported actions and confirm they are blocked. |
| FRP-050 — SOS semantics | If an SOS/emergency action is visible, it is a NO-GO until its destination, recipient, acknowledgement and failure fallback are verified end-to-end. If not in the first pilot, hide it rather than leave a nonfunctional emergency control. | SOS requests, dispatch/acknowledgement result and operator fallback; do not log unnecessary personal details. |
| FRP-116…118, FRP-126…127, FRP-139…140 — compatibility, metadata, build/docs hygiene | Usually deferred unless the deployed artifact or runtime proves a customer-facing or security impact. | Build/version identity, asset load failures, runtime compatibility errors. |
| FRP-121…124, FRP-129…135 — dependency/supply-chain findings | Do not treat version matches alone as proven exploitation. Before production, refresh advisories and determine whether affected code is shipped, reachable and exposed; reachable critical/high-risk paths remain NO-GO. | Exact resolved package/version, advisory status/date, consumer path, reachability decision, deployed exposure. |

This table is deliberately conditional. It is not permission to leave a feature visible while relying on an undocumented workaround.

## 5. Operational severity and response policy

The pilot severity is independent of the source P-level.

| Severity | Event meaning | Immediate response | Pilot disposition |
|---|---|---|---|
| **S0 — Stop** | Wrong person/order authorization or assignment before pickup; cross-account data exposure; leaked privileged credential; emulator mutates production; safety issue; corrupted pre-pickup order/assignment state. | Stop the affected mode/operation immediately, preserve evidence, reconcile affected orders manually, and do not resume until the gate is revalidated. One occurrence is sufficient. | NO-GO for affected path. |
| **S1 — Critical operational failure** | Pre-pickup order creation/visibility/acceptance/assignment fails or hangs; duplicate command changes candidate/driver assignment; order/driver state cannot be reconciled before pickup; GPS/dispatch unavailable without a safe fallback. | Alert pilot operator; use the documented manual recovery; inspect logs and backend readback before retrying. Pause the affected path if unresolved. | Pilot may continue only in unaffected modes with a verified fallback. |
| **S2 — Degraded / recoverable** | Optional feature failure, recoverable display inconsistency, transient request failure, non-core upload or history problem with a working fallback. | Record every occurrence; recover the user; review daily and rank by rate and time lost. | PILOT + MONITOR. |
| **S3 — Minor** | Cosmetic, metadata, non-blocking layout or low-impact performance issue. | Batch into the normal backlog; review weekly. | DEFERRED HARDENING. |

**Override:** security, authorization, safety, cross-account isolation and irreversible pre-pickup order/assignment failures are S0 regardless of observed frequency. Boarding-code registration, post-boarding trip-state bookkeeping and fare settlement are not S0 solely because the app failed to record them; the agreed verbal/cash fallback applies. A low event count must never downgrade a genuine S0.

For S1/S2 prioritization, compare rates rather than raw counts:
- failed operations / total attempts of that operation;
- affected orders / total pilot orders;
- affected drivers or sessions / active drivers or sessions;
- median and p95 recovery time;
- orders requiring manual intervention;
- repeated occurrence by app version, backend version, tenant, order mode and device/platform.

Do not invent numeric rate thresholds before the pilot cohort and expected volume are pinned. Collect denominators first; set thresholds in the pilot acceptance record with the operator.

## 6. Existing logging capability and its limits

The pinned frontend already has a useful four-part diagnostic model:

- **RAW:** immutable technical facts with session/device IDs, app version, platform and optional order/driver IDs; current cap 3,000 records.
- **Flow:** business-process events such as order creation, assignment, arrival, boarding, trip start/finish, cancellation, errors shown and location-source changes; current cap 400 steps.
- **Decision:** order visibility decision matrices, snapshots and interaction timeline; current cap 1,500 records.
- **Interface:** UI interaction log; current cap 250 entries.

The journals share a session ID and are combined by `copyAndClearAllLogs`. Export includes volume/limit information and clears local buffers after successful copy/download. The current implementation stores these journals in browser localStorage and exports them manually; no central live pilot aggregation/alerting path was established by this frontend source review.

**Consequence:** current logs can support a small, supervised pilot only if each device's bundle is collected before buffer rollover and reviewed. They do not, by themselves, provide fleet-wide live monitoring. The existing caps and localStorage availability must be checked; `volume.atLimit` must not be ignored.

The existing Decision log's “facts, not conclusions” rule should be preserved. Record that a command timed out, a state changed, or a card disappeared; do not write interpretations such as “driver ignored order” or “backend accepted invalid PIN” unless the corresponding observed response/readback supports that fact.

## 7. Minimum event contract for pilot monitoring

Add a common envelope to pilot-relevant events, using the existing RAW/Flow/Decision session and trace correlation where possible:

| Field | Meaning |
|---|---|
| `event` / `event_code` | Stable technical/business event, not a human diagnosis |
| `problem_id` | Related FRP ID(s), where known |
| `task_id` | Related FE-CH/FE-T ID, where known |
| `occurred_at` | Client event timestamp; server timestamp should be added on ingestion |
| `role`, `order_mode`, `operation` | Passenger/Driver/Operator; Standard/Voting/Offer; create/take/board/start/finish/cancel/etc. |
| `outcome` | requested / succeeded / rejected / failed / timeout / unknown / recovered |
| `error_class` | transport / HTTP / business-envelope / validation / timeout / authorization / state-conflict / GPS / storage |
| `duration_ms`, `attempt_no` | Latency and retry/attempt number |
| `state_before`, `state_after` | Observed state values where safe and available |
| `app_version`, `frontend_sha`, `backend_version`, `tenant_config_version` | Reproducible deployed context |
| `session_id`, `device_id`, `trace_id`, `order_id`, pseudonymous `driver_id` | Correlation; access controlled |
| `recovered`, `recovery_action`, `recovery_duration_ms` | Whether and how the user/operation recovered |

Do not log boarding PINs, passwords, auth objects, bearer tokens, raw secrets, full URL query strings, document contents, or unnecessary phone/address data. Avoid uploading raw GPS coordinates centrally unless a separately approved diagnostic need requires them. Existing sanitizers redact several secret-shaped keys but do not make arbitrary payloads automatically safe for central collection.

### 7.1 Event families to implement or verify

| Pilot operation | Events / evidence to capture | Existing base |
|---|---|---|
| Order create/search | request, response, created order ID, mode (Standard/Voting/Offer), latency, business result; for Voting keep creation distinct from later confirmation | Flow + RAW; ensure mode-specific counters and outcomes |
| Driver order visibility | API response → selector → LIST_UI/MAP_UI; initial/changed/final decision; heartbeat; visible interaction steps | Decision tracker/matrix and interaction log already exist |
| Take/assign/decline | requested, response, authoritative assignment readback, duplicate/retry and timeout | Flow + RAW; add explicit command result where absent |
| Voting pre-pickup flow and optional boarding code | Voting create, candidate selection, follow-up confirmation and authoritative driver assignment as distinct outcomes; separately log arrival/boarding-code attempt and verbal fallback; never PIN value | Flow event family exists; verify mode-specific outcomes; code-registration gap is monitor-only under this pilot |
| Post-boarding start/finish/cancel | command requested/result, state before/after, retry, timeout, readback; whether parties completed the ride/settlement outside the app | Flow + RAW; PILOT + MONITOR; do not require app settlement or complete trip bookkeeping to admit pilot |
| Passenger↔Driver sync | event/state version on both sides, refresh/reconnect, stale projection, time to converge | Flow + RAW |
| GPS/dispatch | source, fix age, accuracy, permission/error, freshness, publish attempt/result, dispatch decision | RAW location log and Flow location events partly exist |
| Cash settlement / fare complaint | settlement source (offline meter/oral agreement), optional reported discrepancy category, whether resolved by parties; do not require exact amount or log personal details | Record complaints and unresolved cases; app is not fare authority |
| Session/account boundary | login/logout/account switch, reset attempted/completed, counts of user-bound objects cleared | RAW lifecycle; add explicit reset outcome |
| Upload/onboarding | file count, declared MIME, size, validation result, response ID present, privacy/ACL evidence status | Add event only if upload flow is in scope; never file bytes/name |
| Optional Chat/Rating/History | request/result/readback, fallback used, recovery time | Flow has some rating/review events; verify exact result coverage |

### 7.2 Collection and review loop

For a small supervised pilot before central ingestion exists:

1. Export the complete log bundle from every participating device at the end of each operating shift and immediately after every S0/S1 incident.
2. Record the device/app version and operator's shift/order denominator; retain the original bundle before analysis.
3. Check bundle volume and `atLimit`; if any journal reached its cap, mark the period's counts as incomplete.
4. Link each observed event to its FRP/child ticket; separate raw event facts from the operator's severity/impact annotation.
5. Review S0/S1 immediately; review S2 daily; batch S3 weekly.
6. Before retrying a timed-out command, check authoritative order state to avoid duplicate actions.

For a pilot that cannot reliably collect bundles from every device, add an authenticated server-side ingestion path before calling the system “monitored”. Do not mistake localStorage logs for centralized observability.

## 8. Prioritization loop

For each occurrence:

1. **Detect:** identify the event and exact operation/order/session.
2. **Classify:** assign S0–S3 based on the observed consequence, not the FRP's inherited P-level.
3. **Contain:** disable the affected mode/action or use its approved manual fallback.
4. **Measure:** count attempts and failures; calculate rate and recovery time.
5. **Rank:** S0 first, then S1 by risk to core-order completion, then S2 by failure rate × affected users/orders × recovery time, then S3.
6. **Fix:** link the event to one FRP and one implementation/evidence child ticket; avoid reopening a broad parent task for an unrelated symptom.
7. **Verify:** require a code SHA, regression test, tenant/device acceptance and authoritative readback appropriate to the layer.
8. **Reassess:** after a fix, compare the same metric and denominator; do not close based only on the absence of a new complaint.

## 9. Decisions required to finalize admission

The current audit can identify hard safety/security gates, but cannot make a final “pilot may start” decision without a pinned pilot profile. The following are the minimum scope decisions to record:

- Which order modes are enabled on day one: Standard, Voting, Offer?
- Are drivers pre-created/pre-approved, or can they self-register and upload documents?
- Is dispatch dependent on live GPS, or is supervised manual dispatch an accepted fallback?
- Are Chat, Rating, waiting-time extension, history and SOS enabled or hidden?
- Are driver/passenger devices and browser sessions dedicated, or can accounts be switched/shared?

Until these are recorded, conditional FRPs remain conditional NO-GO or OUT OF PILOT SCOPE; do not mark them “pilot allowed” by assumption.

## 10. Stage 59 disposition

**Pilot-oriented triage framework and initial gate map: COMPLETE AS A PROPOSAL.**  
**Final admission decision: OPEN**, pending the pilot profile, authoritative backend/tenant/deployment evidence and physical-device acceptance.  
**Central live telemetry: NOT ESTABLISHED** by the inspected frontend logging implementation.  
**Application changes: NONE. Tests executed in this stage: NONE.**

This stage supersedes “continue with a full FRP inventory” as the immediate next step. The next work is to pin the pilot profile, convert conditional dispositions into final admission decisions, and instrument only the events required to observe accepted residual risks.


## 9. Pilot boundary refinement — 2026-12-08 (supersedes broader security gates above)

The product owner clarified the first-month business model. This section is the controlling pilot-admission interpretation wherever earlier wording in this report is broader or inconsistent.

### 9.1 Operating assumptions

- The service allocates transport demand to an available vehicle. The driver is treated by the platform as the person performing the driving function, not as a customer-facing identity whose personal identity must be matched to the passenger's expectations.
- The platform is not responsible for policing whether the person at the wheel holds the legally required document for the vehicle. That compliance is outside the pilot's application scope and remains with the relevant driver/vehicle owner and public authorities.
- In the ordinary case, the passenger values prompt vehicle arrival more than the identity of a particular driver. The pilot gate is therefore correct and timely vehicle/order allocation, not named-driver continuity.
- Passenger personal data is not a separate pilot-admission gate. Do not expand this pilot into a privacy-compliance project. Avoid unnecessary collection or exposure as sensible hygiene, but do not classify a privacy-only finding as NO-GO absent a concrete effect on order allocation, service operation or a legally mandatory launch condition established by the operator.
- Commission and subscription are not active during the first pilot month. They are excluded from pilot admission, accounting and authorization gates.
- Settlement remains cash, outside the app, by the offline vehicle meter or oral agreement. App fare calculation/display and post-trip settlement are not admission gates.

### 9.2 Controlling NO-GO criteria

For this pilot, a security/authorization finding is NO-GO only when a demonstrated or deployment-relevant path can:

1. Create, suppress, corrupt, divert, falsely confirm or misallocate a real order before vehicle pickup, including the Standard, Voting and Offer flows;
2. Let an unauthorized party or test/emulator control materially disrupt live order allocation, create operationally significant fake demand, or disable service for the pilot cohort;
3. Expose or use a credential with the capability to perform one of the above against the live pilot environment;
4. Cause a concrete safety issue or violate a mandatory legal launch condition specifically established for the pilot.

The platform does not need to prove that the named driver matches a passenger expectation or validate the driver's licensing documents. A personal-data exposure finding by itself is not a pilot NO-GO under the agreed business scope. Commission/subscription integrity is out of scope for month one.

### 9.3 Dispositions for previously broad security categories

- **Server authority / identity (FRP-028, FRP-038, FRP-051, FRP-052, FRP-055):** retain a gate only for unauthorized operations that can affect live order allocation, pilot availability or the live environment. Do not require a broad role/identity model or driver-person matching as an independent admission criterion. localStorage token storage and client route guards are not standalone NO-GO findings.
- **Production credentials / emulator isolation (FRP-007, FRP-052…054, FRP-063, FRP-111, FRP-112, FRP-136…138):** NO-GO only if an exposed credential or test/emulator path can mutate or disrupt the live pilot service/orders. A test artifact or public key without such capability is not sufficient.
- **Executable configuration / HTML / formula trust (FRP-056…061 and Stage 44–46 findings):** NO-GO only where an untrusted or externally reachable input can actually execute code or manipulate live order allocation/service operation in the deployed pilot. A theoretical sink without a reachable pilot input is not enough; retain as hardening/evidence work otherwise.
- **Uploads and onboarding (FRP-015…019, FRP-095…100, FRP-128):** driver document verification/upload is not a platform pilot gate. If a public upload path is not needed, keep it out of the pilot; do not block manual onboarding on upload hygiene.
- **Public artifacts, logs and personal data (FRP-105…110, FRP-113…115, FRP-125 and FRP-049):** classify as NO-GO only if the exposed item enables live service/order manipulation, exposes a credential with that capability, or creates a concrete legally mandated launch issue. Privacy-only exposure is recorded as operational hygiene, not a pilot admission blocker.
- **Fare, commission and subscription:** app fare defects FRP-066…072 remain outside admission; commission/subscription are inactive and are not pilot gates. Offer terms remain in scope only when they influence driver/vehicle selection before pickup.

### 9.4 Operational stop policy

S0/stop is reserved for a demonstrated live-pilot event that corrupts or diverts pre-pickup allocation, permits unauthorized live mutation/disruption, creates a concrete safety issue, or breaches a mandatory pilot launch condition. Remove blanket S0 treatment for generic identity, cross-account privacy, personal-data exposure, boarding-code registration and financial-accounting concerns. An event must state the affected live operation and business consequence; labels such as “authorization weakness” or “data isolation” alone are insufficient.

This refinement changes pilot admission disposition only. It does not erase source findings, change their original FRP IDs/P-levels/evidence grades, or claim that the underlying implementation is fixed. No application code or tests are changed by this documentation update.

## Stage 60 — first-order verification and driver trust

### 60.1 Business risk

Fake demand is a direct threat to driver trust in the service, not merely a generic abuse or security concern. It wastes driver time and damages confidence in the order-allocation mechanism in each pilot mode:

- **Standard:** a driver accepts or acts on an order for a passenger who does not exist.
- **Offer:** a driver spends time evaluating the request and preparing an offer for nonexistent demand.
- **Voting:** drivers spend time competing or making a selection decision against a fictitious passenger request. Repeated incidents can make drivers stop trusting the mechanism itself.

Because all three modes are in the first pilot, fake-demand prevention applies to all three. A control that protects only Standard orders is insufficient.

### 60.2 First-order WhatsApp verification — pilot baseline

For a new customer account, require confirmation of the account's phone number through a one-time code sent via WhatsApp before the account's first order becomes visible to drivers or enters any driver-facing allocation flow.

The required sequence is:

1. A new account submits its first order.
2. The service holds the order in an unverified state; it is not published to drivers and does not enter Standard dispatch, Voting or Offer.
3. The customer receives a one-time WhatsApp verification code for the phone number associated with the account.
4. On successful code verification, the account is marked as phone-verified and the held order may proceed through its selected mode.
5. Subsequent orders from that verified account do not require another code under normal conditions.

The verification must be enforced by the backend, not merely by hiding a button or order card in the frontend. A client must not be able to publish, vote on, offer against, accept or otherwise expose an unverified first order by calling an API directly.

### 60.3 Minimum abuse controls and operational handling

- Expire verification codes and limit incorrect attempts and resend frequency.
- Prevent parallel unverified first-order submissions from bypassing the verification gate for the same account/phone.
- Bind successful verification to the intended account and phone number; do not accept a code issued for another account or number.
- Do not log the code itself. Record only non-secret outcomes and timing needed to diagnose delivery, expiry, failed attempts and successful verification.
- Give the pilot operator a way to record/report suspected fake orders and review repeated incidents by account/phone and order mode, using appropriately limited access.
- A verified phone number is evidence of access to that number, not proof that every subsequent order is genuine. Keep operator reporting and proportionate abuse controls available for verified accounts too.

WhatsApp delivery failure must not silently bypass verification. The order remains unpublished until verification succeeds; the operational recovery procedure must be explicit before launch. Do not require verification on every order by default, because that adds avoidable friction to repeat customers and slows dispatch.

### 60.4 Pilot disposition and evidence

**Pilot disposition: NO-GO for publishing an unverified first order.** The gate applies to Standard, Voting and Offer. The exact verification provider is WhatsApp, as selected for this pilot policy.

Before admission, verify with backend/API evidence that:
- an unverified first order is held and invisible to every driver-facing list, feed, notification and candidate-selection path;
- direct API calls cannot bypass the hold or cause Voting/Offer participation;
- successful verification releases only the intended order/account;
- a verified account can place a repeat order without another code under normal conditions;
- expiry, wrong-code, retry and resend limits work;
- logs and diagnostics never contain the OTP value.

This is a documentation-level pilot requirement, not evidence that the mechanism is already implemented. No application source, backend source or tests were changed in this stage.

### 60.5 Service unavailability and maintenance notice

The pilot requires an operator-controlled service-unavailability mode so the operator can announce planned maintenance or emergency work without leaving customers and drivers to interpret a nonresponsive application as a broken service.

Minimum behavior:

- Show a clear, prominent unavailability notice to both passenger and driver clients when the service is paused. The notice states that the service is temporarily unavailable and displays the operator's message; for planned maintenance it should include the expected start/end window where known.
- The operator must be able to activate and deactivate the notice without requiring a new mobile/web application release. The message and availability state must be centrally controlled and consistently delivered to clients.
- While paused, prevent creation/publication of new orders and prevent drivers from entering new-order acceptance/selection flows. Enforce this at the backend/API boundary; a frontend splash or banner alone is not sufficient.
- Do not strand an already accepted order or a passenger/driver who is already together or travelling. Existing active orders must retain a defined safe handling path: at minimum, clients must be able to see the current order/contact information and use the agreed operational fallback. Maintenance mode must not silently cancel or corrupt active assignments.
- Provide separate operator messages for planned maintenance and emergency unavailability, with a clear recovery/return-to-service state. Do not promise a restoration time when it is unknown.
- If the client cannot retrieve the current service state, it must fail safely and must not assume that new-order submission is available. Define the stale-state behavior and test it.
- Record activation/deactivation, message, actor and timestamps for operational review; do not expose internal technical details unnecessarily.

**Pilot disposition: NO-GO if the operator cannot reliably stop new demand and communicate service unavailability**, or if activating maintenance mode corrupts active pre-pickup assignments or strands active trips. Verify planned and emergency activation, both client roles, backend rejection of new-order mutations, recovery, stale/offline client behavior and preservation of active orders.

This requirement is separate from first-order WhatsApp verification. Backend behavior and the actual client display are to be verified during implementation testing; this document does not claim they already exist.

### Stage 60 additional requirement — client cache invalidation and version enforcement

Verify that after a production release, passenger and driver clients cannot silently continue operating with an obsolete application bundle or incompatible cached resources.

The check must cover the complete delivery/update chain, not merely a user-facing “clear cache” action:

- Browser/WebView HTTP cache and CDN/proxy cache behavior for the HTML entry point and static assets. Confirm that the entry point is revalidated and that content-hashed assets are immutable/version-specific; verify that deployment does not leave HTML pointing to missing or mixed-version assets.
- Service worker / PWA behavior, if present: update discovery, waiting/activation behavior, old cached precache entries, offline startup and the transition from an old worker/bundle to the new one.
- Long-lived open tabs and suspended/resumed mobile clients. A client that was already open during release must detect that its build is obsolete before performing incompatible operations.
- Cache cleanup and old-version retirement: verify that obsolete bundles and resources are no longer selected after update, without deleting data needed by an active order or user session.
- Rollback and interrupted deployment: ensure the client receives a coherent release, not a mixture of old HTML, new assets, stale service-worker cache or incompatible API contract.
- Version visibility: capture the actual client build/release identifier and compare it with the deployed release. Where client and backend versions are incompatible, enforce a controlled update/reload or block unsafe operations; do not rely on a best-effort refresh alone.

Run the checks independently for Passenger and Driver, on the actual pilot delivery channel and physical devices/browsers. Include cold start, warm cache, update while app is open, resume after suspension, offline/online transition, interrupted update and rollback. Inspect effective response headers, CDN behavior, service-worker registration/cache contents where applicable, and network requests; do not infer correctness from a successful build or a manually cleared developer cache.

**Pilot disposition:** NO-GO if a stale or mixed-version client can create, expose, accept, select, confirm or assign a live pre-pickup order incorrectly, or can otherwise corrupt active pilot operations. If an incompatible client is detected, it must be prevented from performing unsafe operations and given a clear recovery path. A cache issue that cannot affect live operations may be recorded as conditional/deferred with evidence.

**Required evidence:** old and new client build IDs; deployed frontend/backend release IDs; relevant cache headers and asset URLs; service-worker version/cache evidence if applicable; test results for both roles and update scenarios; proof that an obsolete client is blocked or safely updated before incompatible operations. This requirement is for verification and evidence; no implementation or test completion is implied by recording it.
