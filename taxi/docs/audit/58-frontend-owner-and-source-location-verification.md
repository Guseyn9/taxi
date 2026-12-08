# Stage 58 — implementation ownership and pinned-source location verification

**Updated:** 2026-12-08  
**Status:** IN PROGRESS — source-location and 84-ticket test-path cross-checks completed; implementation ownership evidence remains open  
**Source baseline:** `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`  
**Documentation branch HEAD before this stage:** `23b04b375e0c72d20c1b58fb12810f71e9a7a2df`

## 1. Scope and constraints

Stage 57 produced 84 atomic child tickets for 84 active FRP IDs across 17 split-required parent work packages. Stage 58 must verify ownership and exact implementation locations without changing FRP IDs, priorities, classifications or application source.

This stage is documentation-only. No application source, tests, CI or deployment configuration are changed. No implementation owner is inferred from an affected role, commit author, or dependency/evidence owner.

## 2. Repository ownership evidence

A recursive tree inspection of the audit branch at the recorded HEAD found:

- No `CODEOWNERS` file at repository root, `.github/CODEOWNERS`, or another path.
- No `OWNERS`, `MAINTAINERS` or `CONTRIBUTING` ownership manifest.
- The `.github` directory contains workflows only.
- No repository file identifies the current implementation team or assigns named people to frontend areas.

The audit branch history is dominated by audit/documentation commits and cannot establish application code ownership. Commit authorship is not accepted as proof of current responsibility.

**Result:** individual implementation owners and team ownership remain **UNASSIGNED / NOT EVIDENCED**. Do not fill the 84 tickets with guessed names. The existing Stage 57 distinction between implementation owner and dependency/evidence owner remains correct.

## 3. Source baseline and location method

The source locations below were checked against the immutable source commit `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`, not against a moving branch name. File paths and line ranges are baseline-specific; line numbers may move after an approved implementation change.

A report-level file list is not sufficient for a child ticket. The required final mapping is:

`FE-CH → FRP → source observation → exact source path + symbol/line range → relevant test path (if present) → implementation/dependency owner`.

Where the source report or current retrieval only identifies a broad report/screen, the location is marked partial rather than guessed.

## 4. Verified first tranche of child-ticket locations

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-001 | FRP-015 | `taxi/src/components/modals/LoginModal/Register.tsx`: requirement-map derivation around lines 100–163; requirement checks around 334–336; field requirements/rendering around 450–526 | Exact file and relevant regions verified |
| FE-CH-002 | FRP-016 | `taxi/src/components/modals/LoginModal/Register.tsx:507`: document-type selector uses `data?.car_models` and carries the TODO to replace with document types | Exact line verified |
| FE-CH-003 | FRP-017 | `taxi/src/components/modals/LoginModal/Register.tsx:287`: registration payload constructs `u_car` | Exact line verified |
| FE-CH-004 | FRP-018 | `taxi/src/components/modals/ProfileModal.tsx:358–452`: car update/create precedes document upload and later driver-details update; relevant multi-request sequence verified | Exact file and relevant sequence verified |
| FE-CH-005 | FRP-019 | `taxi/src/components/modals/ProfileModal.tsx:434–445`: upload response adds `dl_id` only when present, without throwing on missing ID | Exact file and relevant lines verified |
| FE-CH-006 | FRP-024 | `taxi/src/pages/Order/index.tsx:1200–1229`: `onCompleteOrderClick` checks local `driver?.c_started` before calling `driverMapGateway.finish` | Exact file and relevant lines verified |
| FE-CH-007 | FRP-026 | `taxi/src/components/modals/DriverCancelModal.tsx:41–49`: local cancellation marker is written, the API cancellation is started, and navigation occurs without awaiting completion; `taxi/src/tools/driverSelfCancel.ts:111–121` shows the guarded helper used elsewhere | Exact file and relevant lines verified |
| FE-CH-008 | FRP-027 | `taxi/src/pages/Driver/Map.tsx:1844–1885`: map Finish path catches to console and proceeds through `finally` to refresh/navigation | Exact file and relevant sequence verified |
| FE-CH-009 | FRP-030 | `taxi/src/pages/Order/index.tsx:1184–1229`, `taxi/src/pages/Driver/Map.tsx:1844–1885`, and `taxi/src/components/modals/CardModal.tsx:732,965–968,1266–1286,1350–1353` | Exact surfaces verified: CardModal watches the selected order, synchronizes its selected-order ID while active, dispatches start/finish/cancel actions, and performs explicit order/active-list readback after boarding |
| FE-CH-010 | FRP-031 | `taxi/src/components/modals/CancelModal.tsx:72–121` and overlay close handler around line 130; in-flight cancellation and independent close action verified | Exact file and relevant regions verified |
| FE-CH-011 | FRP-033 | `taxi/src/components/modals/RatingModal.tsx:90–127`: `setOrderRating` starts with catch-only handling and modal closes immediately | Exact file and relevant sequence verified |

### Additional verified source locations — FE-CH-012…019

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-012 | FRP-073 | `taxi/src/types/types.ts:81–87` defines the shared booking-driver states; `taxi/src/pages/Driver/Map.tsx:1822–1840` routes Arrived/Started map actions; `taxi/src/tools/driverOffer.ts:1080–1254` classifies Voting/Offer modes | Exact source regions verified; backend transition authority remains external |
| FE-CH-013 | FRP-076 | `taxi/src/pages/Driver/Map.tsx:1804–1811` handles map transition rejection through the shared helper; `taxi/src/pages/Order/index.tsx:1188–1196` starts the detailed-page transition and refreshes/navigates without a local catch in the inspected handler | Exact source regions verified |
| FE-CH-014 | FRP-034 | `taxi/src/state/orders/reducer.ts:66–74` writes full order detail; `taxi/src/state/orders/reducer.ts:89–114` merges list projections; `taxi/src/state/orders/selectors.ts:185–200` prefers `value` over `partial` | Exact reducer/selector regions verified |
| FE-CH-015 | FRP-041 | `taxi/src/tools/driverOffer.ts:635–680` reads/writes passenger confirmed-choice state; `taxi/src/pages/Passenger/VotingForm.tsx:446–558` derives its local selected-driver state; `taxi/src/components/PassengerLiveOrder/index.tsx:69–74` initializes its own selected-driver projection | Exact source regions verified |
| FE-CH-016 | FRP-042 | `taxi/src/pages/Passenger/VotingForm.tsx:446–558` and `taxi/src/components/PassengerLiveOrder/index.tsx:69–74` are the two selected-driver resolution call sites; `taxi/src/tools/driverOffer.ts:635–680` supplies shared confirmed-choice storage | Exact call sites verified; the semantic difference remains described by Stage 17 |
| FE-CH-017 | FRP-014 | `taxi/src/state/clientOrder/reducer.ts:33,47,232` initializes/restores/updates persisted phone state; `taxi/src/state/user/sagas.ts:175–185` handles logout and clears order state but does not clear the persisted client-order phone in this sequence | Exact persistence and logout regions verified |
| FE-CH-018 | FRP-038 | `taxi/src/state/user/sagas.ts:175–186`, `taxi/src/state/user/reducer.ts:58–71`, `taxi/src/state/rootReducer.ts:26–38`, `taxi/src/state/orders/reducer.ts:141–155`, `taxi/src/state/clientOrder/reducer.ts:249–260`, and `taxi/src/state/clientOrder/sagas.ts:97–109` | Exact reset boundary and fields verified: logout clears user/tokens immediately, but `clearOrders()` runs only after remote logout succeeds; orders CLEAR clears list IDs and nulls cached values; client-order RESET leaves `from`, `fromPolygons`, phone/phoneEdited, `locationClass`, selectedOrder and status/message untouched; resetSaga removes only carClass, seats, to, comments, time and price keys. Root reducer has no account-wide reset |
| FE-CH-019 | FRP-039 | `taxi/src/pages/Passenger/index.tsx:148–158,824–830`, `taxi/src/components/PassengerLiveOrder/index.tsx:69–74,126–150`, `taxi/src/components/MiniOrders/index.tsx:31–43`, `taxi/src/state/orders/reducer.ts:19–24`, and `taxi/src/state/user/sagas.ts:200–228` | Exact reload path verified: Redux orders and selectedOrder start in memory defaults; auth is rehydrated from `state.user.tokens`; Passenger derives the selected order by matching the in-memory selectedOrder ID against fetched activeOrders; MiniOrders consumes activeOrders only; PassengerLiveOrder rehydrates its separate confirmed/rejected-choice hints by order ID. The active order list is refetched, but selected-order UI context is not durably restored by this path |

### Additional source locations — FE-CH-020…023 (GPS and location)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-020 | FRP-090 | `taxi/src/state/geolocation/actionCreators.ts:13–17`, `taxi/src/state/orders/actionCreators.ts:19–29`, `taxi/src/pages/Driver/index.tsx:160–176`, `taxi/src/pages/Order/index.tsx:728–739`, `taxi/src/components/modals/CardModal.tsx:1101–1112`, and repository code-search results for `activateSending` / `geolocationActionCreators.activateSending` | Activation call sites reconciled: Driver ready-order watch activates sending only when `emulatorOrdersEnabled`; the other application call sites are Voting-participant effects on Order and active CardModal. No general non-emulator Driver publisher call site was found. This remains a frontend-source conclusion; backend/native/external publishers are outside this source boundary |
| FE-CH-021 | FRP-091 | `taxi/src/state/geolocation/sagas.ts:84–105` stores success and leaves the prior selector value untouched on failure; `taxi/src/tools/utils.ts:619–631` performs the browser GPS read; `taxi/src/pages/Driver/Map.tsx:122,324–332,420–435` stores and later reads persisted map/demo positions | Exact source mechanisms verified; persisted demo-position freshness is not checked in the shown reader |
| FE-CH-022 | FRP-092 | `taxi/src/API/location.ts:7–15` serializes only latitude/longitude; `taxi/src/tools/convert.ts:8–21` parses driver `l_datetime`; Stage 42 traces the snapshot consumer path | Exact request/parse regions verified; backend persistence/freshness semantics remain external |
| FE-CH-023 | FRP-093 | `taxi/src/pages/Driver/Map.tsx:324–345,1967–2012,2056–2069` and `taxi/src/tools/emulatorMode.ts:147–190` | Exact update path verified: the browser GPS sampler is gated by emulator orders and disabled in Driver Emulator mode; it skips hidden tabs/in-flight requests, rejects jumps over 450 m while retaining the previous point, and logs acquisition errors without clearing the prior accepted point. Accepted fixes update `lastPositions` and persist a timestamped browser point. Separately, route-emulator ticks update the demo position, parked position and persisted per-order demo position; the browser emulator stores/emits per-driver locations and clears them on Stop |

### Additional source locations — FE-CH-024…031 (Passenger mutations, actions and communication)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-024 | FRP-044 | `taxi/src/API/order.ts:869–888` implements the waiting-time mutation; `taxi/src/platform/adapters/LegacyPassengerGateway.ts:96–100,179–194` routes the passenger action to that API method | Exact caller/mutation locations verified; business-error acceptance behavior remains the finding under review |
| FE-CH-025 | FRP-074 | `taxi/src/platform/adapters/backendError.ts:34–48` defines response-level error recognition; `taxi/src/platform/adapters/LegacyBackendGateway.ts:3,47–50` wraps selected operations; `taxi/src/state/orders/actionCreators.ts:78–100` contains the separate thunk response classifier | Exact classifier locations verified |
| FE-CH-026 | FRP-075 | `taxi/src/state/orders/sagas.ts:1105–1125` directly calls `API.cancelDrive`; `taxi/src/state/cars/actionCreators.ts:10–28` directly calls car API mutations; `taxi/src/state/user/helpers.ts:3–59` calls upload/edit-user API methods outside the common Gateway | Exact direct-call locations verified |
| FE-CH-027 | FRP-045 | `taxi/src/state/orders/sagas.ts:944–963`, `taxi/src/pages/Driver/index.tsx:160–176`, `taxi/src/pages/Driver/Orders.tsx:66–99,710–745`, `taxi/src/pages/Passenger/index.tsx:824–830`, `taxi/src/components/MiniOrders/index.tsx:31–43`, and repository code-search results for `ordersSelectors.historyOrders` / `historyOrders(state)` | Consumer search reconciled: history polling and the history selector are consumed by Driver Orders and the legacy Driver snapshot provider; Passenger renders MiniOrders, whose store binding selects `activeOrders` and `selectedOrder`, not `historyOrders`. No Passenger archive/history UI consumer was found in the indexed source. Product requirement remains unconfirmed |
| FE-CH-028 | FRP-047 | `taxi/src/platform/platform-interface/surfaces/passenger/passengerActions.ts:1–17` declares 12 actions; `taxi/src/platform/adapters/LegacyPassengerGateway.ts:179–202` implements the legacy mutation switch and rejects unsupported actions | Exact declaration/handler boundary verified |
| FE-CH-029 | FRP-048 | `taxi/src/platform/adapters/LegacyPassengerGateway.ts:65–114,179–202` contains Passenger mutations; `taxi/src/platform/adapters/DriverMapGateway.ts` is the Driver lifecycle gateway; `taxi/src/platform/adapters/FsmTaxiCommandTransport.ts` carries FSM command transport | Exact adapter boundaries verified; per-operation deployed transport remains external |
| FE-CH-030 | FRP-049 | `taxi/src/components/Chat/Toggler.tsx:32–54` builds the chat identity and opens the surface; `taxi/src/components/Chat/index.tsx:98–108,175–187` opens/sends through `chatGateway`; `taxi/src/platform/adapters/LegacyChatGateway.ts:8–48` uses the separate WebSocket service | Exact UI/gateway path verified |
| FE-CH-031 | FRP-050 | `taxi/src/components/modals/PassengerSosModal.tsx:7–8,80–85` calls the SOS helper; `taxi/src/tools/passengerSos.ts:1–29` validates the cancel result; `taxi/src/platform/adapters/LegacyPassengerGateway.ts:75–80,179–188` maps cancellation to the existing legacy cancel mutation | Exact SOS-to-cancellation path verified |

### Additional source locations — FE-CH-032…039 (security and runtime trust boundaries)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-032 | FRP-007 | `taxi/src/API/index.ts:650,718–728`: browser source contains the OpenRouteService token and sends it in the request Authorization header | Exact source location verified |
| FE-CH-033 | FRP-051 | `taxi/src/state/user/sagas.ts:62–121,202–204` persists/restores the API token pair in localStorage; `taxi/src/state/user/reducer.ts:58–80` handles logout token state | Exact persistence locations verified |
| FE-CH-034 | FRP-052 | `taxi/src/config/env.js:59–95` injects all `REACT_APP_*` values into client DefinePlugin data; `taxi/src/platform/adapters/FsmTaxiCommandTransport.ts:34–36,109–124`, `FsmOrderSnapshotTransport.ts:55,283–309`, and `FsmDriverSnapshotTransport.ts:76,335–363` read and use the shared FSM token | Exact source regions verified; Stage 57 P0 priority preserved unchanged |
| FE-CH-035 | FRP-053 | `taxi/src/platform/adapters/FsmOrderSnapshotTransport.ts:270–290` and `taxi/src/platform/adapters/FsmDriverSnapshotTransport.ts:325–343` add the configured token to the WebSocket URL query parameter | Exact source locations verified |
| FE-CH-036 | FRP-054 | `taxi/src/API/auth.ts:171–188` logs the complete Google auth input object before the token exchange | Exact source location verified |
| FE-CH-037 | FRP-056 | `taxi/src/components/JSONForm/JSONFormElement.tsx:185–201` renders the computed checkbox label through `dangerouslySetInnerHTML` | Exact source location verified |
| FE-CH-038 | FRP-057 | `taxi/src/config.ts:16–29,36–67` constructs and loads the remote tenant JavaScript URL from the selected config name and persists that name | Exact source location verified |
| FE-CH-039 | FRP-059 | `taxi/src/components/modals/MessageModal.tsx:94–97,130–136` reads tenant support values, applies an email heuristic and calls `window.open` | Exact source location verified |

The P0 classification of FRP-052 remains intact. This location pass confirms the browser-side injection/use path; it does not establish which token value is configured in any deployed environment or its actual backend privileges.

### Additional source locations — FE-CH-040…042 (URL and diagnostic input)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-040 | FRP-060 | `taxi/src/state/user/sagas.ts:281–290` reads and decodes `auth_hash`; `taxi/src/state/rootSaga.ts:13–16` starts user/root saga effects together | Exact source regions verified |
| FE-CH-041 | FRP-061 | `taxi/src/components/modals/LoginModal/Login.tsx:127–136,207–210` decodes URL-prefill values and provides the shared query helper | Exact source regions verified |
| FE-CH-042 | FRP-062 | `taxi/src/tools/frontendLog.ts:265–276` captures `href` and `search` in the environment snapshot; export paths call the same snapshot helper | Exact source region verified |

### Additional source locations — FE-CH-043…049 (file uploads and user content)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-043 | FRP-095 | `taxi/src/components/modals/LoginModal/Register.tsx:74–82` validates only `value[0].type` for the registration image array | Exact source location verified |
| FE-CH-044 | FRP-096 | `taxi/src/components/Input/index.tsx:192–199,342–356` appends selected files and renders previews without a size/count limit; registration enables `multiple` on its three document inputs at `Register.tsx:519–570` | Exact source regions verified |
| FE-CH-045 | FRP-097 | `taxi/src/API/index.ts:83–103` sends uploaded file data with `private: 0` | Exact source location verified |
| FE-CH-046 | FRP-098 | `taxi/src/API/index.ts:83–103` forwards the upload response and derives `dl_id` without validating the full response schema | Exact source location verified |
| FE-CH-047 | FRP-099 | `taxi/src/components/Input/index.tsx:342–348` and `taxi/src/components/JSONForm/JSONFormElement.tsx:215–229` create preview object URLs; neither preview component has a matching revoke path. `frontendLog.ts` has a separate explicit revoke path for downloaded logs | Exact preview creation sites verified |
| FE-CH-048 | FRP-100 | `taxi/src/pages/Sandbox/index.tsx:48–55` reads the selected file as text and immediately calls `JSON.parse` before setting the editor state | Exact source location verified |
| FE-CH-049 | FRP-128 | `taxi/src/components/modals/ProfileModal.tsx:230–236,576–581` reads the first selected avatar file and converts it to Base64; the input has no `accept` restriction and handler has no MIME/size validation | Exact source locations verified |

### Additional source locations — FE-CH-050…055 (emulator exposure and backend mutation)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-050 | FRP-063 | `taxi/src/tools/emulatorMode.ts:332–350` persists the `driverEmulator`/`extEmulator` query flag; `taxi/src/state/orders/sagas.ts:48–52,511–516,862–867,937–942` uses it to bypass the Driver empty-order gate | Exact source regions verified |
| FE-CH-051 | FRP-111 | Tracked `taxi/driver-emulator/config.json` contains real-account configuration; `taxi/src/components/DriverEmulatorPanel/browserEmulator.ts:111–153` contains browser emulator account definitions. Credential values intentionally omitted from this report | Exact locations verified; no credential material copied |
| FE-CH-052 | FRP-112 | `taxi/src/components/Header/index.tsx:196–238,716–719` creates and renders the emulator controls/panel; `taxi/src/components/DriverEmulatorPanel/index.tsx:98–105` dispatches Start/Stop/Check | Exact UI/control path verified |
| FE-CH-053 | FRP-136 | `taxi/src/components/DriverEmulatorPanel/browserEmulator.ts:74,245–255` targets the live gruzvill API; driver and client emulator flows perform authenticated API operations, including activation/location/order lifecycle paths | Exact live-backend boundary verified |
| FE-CH-054 | FRP-137 | `taxi/src/components/DriverEmulatorPanel/browserEmulator.ts:947–952,987–1040` shows driver Check calls initialization that logs in, may request manager approval, activates the car, sets the driver online and sends location; `2404–2410,2576–2668` shows client Check can register an account when login fails | Exact mutating Check path verified; Check is not read-only |
| FE-CH-055 | FRP-138 | `taxi/src/components/DriverEmulatorPanel/browserEmulator.ts:947–977` driver Stop clears browser timers/local emulator state but does not issue a backend offline/status mutation; the driver initialization path calls `setOnline` at `initBot` | Exact local-only stop boundary verified; backend driver status remains independent |

The credential-bearing source paths above are documented without reproducing any usernames, passwords, tokens or account identifiers. The Stage 57 priority labels, including conditional P0/P1 gates, remain unchanged.

### Additional source locations — FE-CH-056…063 (CI artifacts, public files and dependency metadata)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-056 | FRP-102 | `.github/workflows/e2e.yml:85–103` installs dependencies and runs Playwright; no dependency-advisory/audit step is defined in this workflow | Exact workflow boundary verified |
| FE-CH-057 | FRP-113 | `taxi/playwright.config.ts:20–55,130–150` sets failure traces by default and selectively disables them for some projects; `.github/workflows/e2e.yml:120–126` uploads artifacts with `if: always()` and seven-day retention | Exact trace/artifact paths verified |
| FE-CH-058 | FRP-114 | The pinned `taxi/public/` tree includes development/configuration files such as `.editorconfig`, `.eslintrc.json`, `.vercelignore` and multiple `FIX_REPORT_*.txt` files; e.g. `taxi/public/FIX_REPORT_GRUZVILL_OFFER_COMMENT_ERROR.txt` | Exact public-directory locations verified |
| FE-CH-059 | FRP-125 | `taxi/.gitignore:16–26` ignores selected local environment files and `.env.e2e.local`, but does not use a general `.env`/`.env.*` exclusion | Exact ignore-rule region verified |
| FE-CH-060 | FRP-121 | `taxi/lib/react-dev-utils/package.json:1–18,45–89` declares upstream Create React App repository metadata, a `gitHead` value and package dependencies; no in-repository maintenance owner/provenance record was found | Exact package metadata verified; ownership/provenance remains unestablished |
| FE-CH-061 | FRP-122 | `taxi/package.json` and `taxi/package_fixed.json` are parallel manifest-like files with the same package name/version and dependency sections | Exact duplicate-manifest locations verified |
| FE-CH-062 | FRP-123 | `taxi/package-lock.json` v3 contains six versioned dependency-package entries marked `hasInstallScript` among 2,121 versioned dependency entries; the relevant package paths include `@parcel/watcher`, `core-js`, `es5-ext`, `fsevents` and nested `fsevents` entries | Exact lockfile evidence verified |
| FE-CH-063 | FRP-124 | `taxi/package-lock.json` v3 contains 2,121 versioned dependency-package entries; 1,217 have an explicit `license` field and 904 do not. The 2,123 non-root records also include two local-link records, both without `license`; including those and the root-project record gives 2,124 total `packages` records and 907 records without `license` | Exact lockfile evidence verified |

The package-lock counts above were recomputed directly from `packages` in the JSON at the pinned source SHA. The denominators are explicit: 2,121 versioned dependency records; 2,123 non-root records when the two local links are included; and 2,124 total records when the root-project record is included. The corresponding missing-`license` counts are 904, 906 and 907. These figures reconcile the versioned-dependency count with Stage 28's all-record count. Missing a lockfile `license` field is a metadata gap; it is not by itself a legal conclusion about the underlying package license.

### Additional source locations — FE-CH-064…070 (dependency lockfile findings)

The following locations were verified in `taxi/package-lock.json` at the pinned baseline. The package paths and versions below are lockfile evidence; advisory applicability was inherited from the Stage 57 source reports and was not independently re-scored in this ownership/location pass.

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-064 | FRP-129 | `taxi/package-lock.json:23874+` — `node_modules/webpack-dev-server`, version `5.2.0` | Exact lockfile package/version verified |
| FE-CH-065 | FRP-130 | `taxi/package-lock.json:17836+` — `node_modules/postcss`, version `8.5.2` | Exact lockfile package/version verified |
| FE-CH-066 | FRP-131 | `taxi/package-lock.json:16846+` — `node_modules/minimatch`, version `3.0.4` | Exact lockfile package/version verified |
| FE-CH-067 | FRP-132 | `taxi/package-lock.json:551+` — `lib/react-dev-utils/node_modules/loader-utils`, version `1.2.3` | Exact nested package/version verified |
| FE-CH-068 | FRP-133 | `taxi/package-lock.json:297+` — `lib/react-dev-utils/node_modules/cross-spawn`, version `7.0.1` | Exact nested package/version verified |
| FE-CH-069 | FRP-134 | `taxi/package-lock.json:6604+` — `node_modules/axios`, version `0.21.4` | Exact package/version verified |
| FE-CH-070 | FRP-135 | `taxi/package-lock.json:16699+` — `node_modules/micromatch`, version `3.1.10` | Exact package/version verified |

### Additional source locations — FE-CH-071…077 (deployment and browser delivery)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-071 | FRP-104 | `taxi/vercel.json:2` sets `WEBPACK_SKIP_MINIFY=true`; `taxi/config/webpack.config.js:177–182` disables production minimization when that variable is true | Exact build/config path verified |
| FE-CH-072 | FRP-105 | `taxi/vercel.json:4–10` declares `Access-Control-Allow-Origin` with a trailing slash | Exact config line verified |
| FE-CH-073 | FRP-106 | `taxi/vercel.json:4–63` declares CORS and cache headers but no CSP, HSTS, X-Content-Type-Options, Referrer-Policy or Permissions-Policy headers | Exact config boundary verified; deployment-level headers still need runtime confirmation |
| FE-CH-074 | FRP-107 | Duplicate `vercel.json` files exist at `taxi/vercel.json`, `taxi/public/vercel.json`, `taxi/src/vercel.json` and `taxi/scripts/vercel.json`; `taxi/scripts/build.js:196–202` copies the public directory into build output | Exact duplicate/copy locations verified |
| FE-CH-075 | FRP-108 | `taxi/public/service-worker.js:1–22` deletes all CacheStorage entries and unregisters itself; `taxi/src/appCache.ts:260–305` separately deletes app caches and unregisters legacy workers | Exact cleanup paths verified |
| FE-CH-076 | FRP-109 | `taxi/public/external-analytics-guard.js:38–80,119–145` monkey-patches fetch, sendBeacon, XHR and DOM insertion primitives | Exact script locations verified |
| FE-CH-077 | FRP-110 | `taxi/vercel.json:32–46` assigns long-lived cache headers to static/assets/mock paths; related entries continue through line 53 | Exact cache-policy region verified |

### Additional source locations — FE-CH-078…084 (public map data and release metadata)

| Child ticket | FRP | Pinned source location verified | Location result |
|---|---|---|---|
| FE-CH-078 | FRP-115 | `taxi/public/mock/agadir.json` is the public map-data payload; `taxi/src/API/way.ts:12–14,25–27` loads `/mock/agadir.json` and `/mock/agadir.osm` | Exact asset/consumer locations verified |
| FE-CH-079 | FRP-116 | `taxi/package.json:56` declares Leaflet `^1.9.4`; `taxi/public/index.html:25–28` references Leaflet CSS/JS `1.6.0` | Exact version mismatch verified |
| FE-CH-080 | FRP-117 | `taxi/public/manifest.json:1–26` retains `React App` and `Create React App Sample` identity | Exact manifest lines verified |
| FE-CH-081 | FRP-126 | `taxi/src/constants.ts:1` uses app name `taxi-web`; `taxi/package.json:1–4` version is `0.1.20`; `taxi/src/version.json:2` is `0.1.22`; manifest name remains default | Exact release-surface locations verified |
| FE-CH-082 | FRP-127 | `taxi/pre-build.js:6–20` rewrites `src/version.json` buildTimestamp; `taxi/package.json:108–118` invokes it through build/start lifecycle scripts | Exact mutation/lifecycle path verified |
| FE-CH-083 | FRP-139 | `taxi/public/custom-ui-fixes.css` and `taxi/public/custom-ui-fixes.js` are present in the public tree; `taxi/scripts/build.js:196–202` copies all public files to build output | Exact asset/copy paths verified |
| FE-CH-084 | FRP-140 | `taxi/readme.md:1–4` requires Node.js up to v14; `taxi/package.json:232–234` declares `engines.node: 24.x` | Exact conflicting documentation/engine declarations verified |

## 5. Confirmed frontend ownership domains (path-level only)

The following are repository path boundaries, not named owners:

- Driver registration and profile UI: `taxi/src/components/modals/LoginModal/Register.tsx`, `taxi/src/components/modals/ProfileModal.tsx`.
- Order API payloads and lifecycle transport: `taxi/src/API/order.ts`, `taxi/src/platform/adapters/LegacyBackendGateway.ts` and the related FSM/driver-map gateway paths.
- Driver order page and map lifecycle UI: `taxi/src/pages/Order/index.tsx`, `taxi/src/pages/Driver/Map.tsx`.
- Passenger/driver modal and card surfaces: `taxi/src/components/modals/`, `taxi/src/components/MiniOrders/`.
- Shared API serialization: `taxi/src/tools/api.ts`.
- E2E acceptance: `taxi/e2e/` and `taxi/playwright.config.ts`; CI orchestration: `.github/workflows/e2e.yml`.

These boundaries can guide routing to a team after the team roster is supplied, but do not justify assigning one person or team today.

## 6. Stage 58 completion status

| Check | Result |
|---|---|
| Stage 57 ticket inventory (84 child tickets / 84 active FRPs) | Reused; not regenerated |
| CODEOWNERS/ownership manifests | Checked; none found |
| Named implementation team | Not present in repository evidence |
| Individual implementation owners | 0 assigned; correctly left unassigned |
| Source-location verification | 84/84 mappings reconciled against the pinned source; the six formerly partial mappings now have symbol-level, field-level, call-site or repository-search evidence |
| Test-path cross-check | 84/84 child tickets reviewed against all 51 Jest test files and 12 Playwright specs; exact/adjacent coverage and gaps are recorded in Section 10 |
| Test execution | No new tests executed in this pass; the existing exact-SHA A2 evidence remains 51 suites / 412 tests passed (Actions run #5) |
| Application source/test changes | None |
| Priority/FRP/classification changes | None |

## 7. Next actions

1. Ask the implementation lead for the current team roster/path ownership or add an approved CODEOWNERS file on the implementation branch. Do not invent ownership on the audit branch.
2. Keep backend, tenant, product, deployment and test-evidence dependencies separate from implementation ownership.
3. Keep product/API and backend/deployment dependencies separate from implementation ownership; carry the explicit open gates into implementation planning.

**Stage 58 evidence pass is complete; ownership assignment remains open.** All 84 source mappings and all 84 test-path entries have been reviewed, and the test-path dispositions have been added to the Stage 57 child-ticket register and this closure matrix. Named implementation-team ownership remains unverified; test presence does not imply execution or feature closure. This does not authorize implementation or imply pilot readiness.


### Verification note

The additional locations above were fetched from the exact baseline commit SHA. FE-CH-018…020, FE-CH-023 and FE-CH-027 now include field-level, symbol-level or repository code-search evidence. The negative claims remain scoped to the inspected frontend repository: backend/native publishers and product requirements are not inferred from source absence.




## 8. Audit-branch isolation verification

A Git tree comparison was performed after the Stage 58 documentation updates:

- Audit branch HEAD before this evidence-note update: `b01df7915207a6e52e4be19a2cb84623ddcd7647`; root tree `5ebceda462c6319f150568e87de550048edd520a`.
- Pinned `main` HEAD: `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`; root tree `d3431925a3de3f1bdddbdc3e63936c552ebfa563`.
- Changed blob paths: 77 total — 76 under `taxi/docs/audit/` and one audit-only workflow, `.github/workflows/audit-a2-pinned.yml`.
- Changed blob paths outside audit documentation and that isolated audit workflow: **0**.

This confirms that the Stage 58 work and prior audit additions have not modified application source, production build configuration, or the shared E2E workflow. The audit workflow is isolated from production application behavior.

## 9. Earlier test-path cross-check — six formerly partial mappings (superseded by Section 10)

This is a source-presence cross-check against the pinned test tree, not execution evidence. Stage 43's broader test reconciliation was reused where applicable; no test command was run during this pass.

| Child ticket / FRP | Existing related test paths | Coverage boundary |
|---|---|---|
| FE-CH-009 / FRP-030 | `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`, `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; E2E `taxi/e2e/driver-boarding.spec.ts`, `taxi/e2e/trip-finish.spec.ts`, `taxi/e2e/trip-interruption.spec.ts` | Gateway/command and selected lifecycle journeys have test sources. No direct CardModal component test or explicit contract test comparing all three independent lifecycle callers was found |
| FE-CH-018 / FRP-038 | No dedicated same-context logout/login or account-switch teardown test identified in the pinned test tree; see Stage 43 | Reducer/saga reset boundaries and logout failure cleanup remain without focused lifecycle regression coverage |
| FE-CH-019 / FRP-039 | `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`, `taxi/src/platform/platform-interface/__tests__/PassengerSurface.test.js`, `PassengerChannelBoundary.test.js` | These cover passenger UI/surface boundaries, not reload restoration of active order, selected order ID or pending submission correlation; no direct reload/re-login test identified |
| FE-CH-020 / FRP-090 | `taxi/src/tools/driverLocationLog.test.ts` | Diagnostic logging/source-change tests only; no dedicated geolocation acquisition, sender activation, `POST /location` or normal non-emulator Driver publisher test identified |
| FE-CH-023 / FRP-093 | `taxi/src/tools/driverLocationLog.test.ts`, `taxi/src/tools/driverRouteEmulator.test.ts` | Diagnostic event and route-model tests exist; neither exercises the Driver Map browser GPS sampler's 450 m rejection, retained-point behavior, hidden-tab pause or acquisition-error branch |
| FE-CH-027 / FRP-045 | No Passenger archive/history UI test identified; related Driver surface uses `taxi/src/pages/Driver/Orders.tsx` and the selector/source mapping in Stage 58 | The Passenger surface binds `MiniOrders` to active orders only. No test can establish a Passenger history consumer where no such source consumer was found; product requirement remains unconfirmed |

**Result for these six tickets:** related test sources were identified where they exist; none of the listed test files was executed in this pass. The uncovered account-isolation, order-reload, ordinary-driver GPS and map-sampler branches remain explicit test gaps. This six-ticket checkpoint is superseded by the all-84 cross-check in Section 10.

## 10. Test-path cross-check — all 84 child tickets

**Method and denominator.** The pinned source tree `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf` contains 51 Jest test files under `taxi/src` and 12 Playwright specs under `taxi/e2e`. The file inventory was compared with each child ticket's exact source location, the corresponding source report and the test-gap reconciliations in Stages 43 and A5. “Related” means that a test exercises a neighboring helper, adapter, UI state or broader user journey; it does not mean the child ticket's exact defect is asserted. “No direct test identified” is scoped to this pinned test tree.

| Child | FRP | Relevant test source(s) at pinned SHA | Coverage assessment |
|---|---|---|---|
| FE-CH-001 | FRP-015 | None identified | Registration requirement-map behavior has no dedicated registration test |
| FE-CH-002 | FRP-016 | None identified | Document-type selector/product mapping has no dedicated test |
| FE-CH-003 | FRP-017 | None identified | Pre-approval vehicle payload has no dedicated registration contract test |
| FE-CH-004 | FRP-018 | None identified | Multi-request profile-save atomicity has no dedicated test |
| FE-CH-005 | FRP-019 | None identified | Missing upload ID/error handling has no dedicated test |
| FE-CH-006 | FRP-024 | `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/e2e/trip-finish.spec.ts` | Related lifecycle command and Finish journey coverage; no assertion for the local `c_started` precondition |
| FE-CH-007 | FRP-026 | `taxi/src/tools/driverSelfCancel.test.ts`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/e2e/trip-interruption.spec.ts` | Guarded helper and cancellation journeys are covered; modal's fire-and-forget request/navigation sequence is not directly tested |
| FE-CH-008 | FRP-027 | `taxi/e2e/trip-finish.spec.ts`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js` | Successful Finish is covered; Map Finish rejection followed by navigation/context closure is not |
| FE-CH-009 | FRP-030 | `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; `taxi/e2e/driver-boarding.spec.ts`, `taxi/e2e/trip-finish.spec.ts`, `taxi/e2e/trip-interruption.spec.ts` | Gateway/command and selected lifecycle journeys are covered; no CardModal component test or cross-caller parity contract test |
| FE-CH-010 | FRP-031 | `taxi/e2e/standard-order-cancel-before-assignment.spec.ts`; `taxi/e2e/offer-passenger-cancel.spec.ts`; `taxi/e2e/passenger-sos.spec.ts` | Cancellation flows are covered; closing the cancellation modal while its request is in flight is not directly asserted |
| FE-CH-011 | FRP-033 | None identified | No Rating-specific Jest test or Rating Playwright spec; payload/error/retry/readback gap confirmed in A5 |
| FE-CH-012 | FRP-073 | `taxi/src/tools/driverBoarding.test.ts`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverBoardingCommandPath.test.js`; `taxi/src/platform/adapters/__tests__/DriverBoardingProjection.test.js`; `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; `taxi/e2e/driver-boarding.spec.ts`, `taxi/e2e/voting-order.spec.ts` | Boarding and command completion have focused coverage; full authoritative transition parity across Standard/Voting/Offer remains external/integration work |
| FE-CH-013 | FRP-076 | `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverCommandCompletionWaiter.test.js`; `taxi/e2e/trip-finish.spec.ts`, `taxi/e2e/trip-interruption.spec.ts`, `taxi/e2e/passenger-driver-flow.spec.ts` | Generic gateway rejection and selected terminal journeys are covered; detailed-page Start rejection and along-the-way failure recovery are not directly tested |
| FE-CH-014 | FRP-034 | `taxi/src/state/orders/__tests__/refreshOrder.test.js`; `taxi/src/platform/adapters/__tests__/FsmOrderSnapshotTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js` | Direct test asserts newer list partial can coexist with stale full `value`; broader projection precedence/reconciliation is not fully covered |
| FE-CH-015 | FRP-041 | `taxi/src/tools/alongTheWayCandidate.test.ts`; `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`; `taxi/e2e/offer-order.spec.ts`, `taxi/e2e/voting-order.spec.ts` | Driver-side candidate filtering and passenger FSM are covered; unconfirmed Passenger selected-driver fallback/readback is not |
| FE-CH-016 | FRP-042 | `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`; `taxi/src/platform/platform-interface/__tests__/PassengerSurface.test.js`; `taxi/e2e/offer-order.spec.ts`, `taxi/e2e/voting-order.spec.ts` | Surface/state and order-mode flows are covered; no paired assertion that VotingForm and PassengerLiveOrder resolve the same selected driver |
| FE-CH-017 | FRP-014 | None identified | Persisted phone isolation across logout/login or account switch has no dedicated test |
| FE-CH-018 | FRP-038 | None identified for account-boundary teardown | A5 confirms no same-context logout/login or two-account isolation test; generic reconnect/polling tests do not test domain-state reset |
| FE-CH-019 | FRP-039 | `taxi/src/pages/Passenger/__tests__/uiFsm.test.js`; `taxi/src/platform/adapters/__tests__/LegacyReduxSnapshotProvider.test.js`; `taxi/src/platform/platform-interface/__tests__/PassengerSurface.test.js`; `taxi/e2e/offer-driver-decline.spec.ts`, `taxi/e2e/offer-passenger-cancel.spec.ts`, `taxi/e2e/passenger-sos.spec.ts` | UI projection and some reload-after-order journeys are covered; selected/pending order restoration and account/reload correlation are not |
| FE-CH-020 | FRP-090 | `taxi/src/tools/driverLocationLog.test.ts` | Diagnostic location logging only; no ordinary non-emulator Driver publisher/acquisition/send test |
| FE-CH-021 | FRP-091 | `driverLocationLog.test.ts`; `taxi/src/tools/driverRouteEmulator.test.ts` | Diagnostic loss/source-change and route-emulator model are covered; stale browser GPS fix retention/rejection is not |
| FE-CH-022 | FRP-092 | `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js`; `taxi/src/platform/platform-interface/__tests__/DriverPresentation.test.js` | Snapshot projection is covered; location request timestamp/accuracy and consumer freshness enforcement are not |
| FE-CH-023 | FRP-093 | `driverLocationLog.test.ts`; `driverRouteEmulator.test.ts` | Diagnostic and route model tests exist; Map browser sampler jump threshold, hidden-tab and acquisition-failure branches are not |
| FE-CH-024 | FRP-044 | `taxi/src/platform/adapters/__tests__/backendError.test.js`; `taxi/src/platform/adapters/__tests__/LegacyBackendGateway.test.js` | Generic HTTP-200 business-error normalization is covered; waiting-time mutation request/response and UI rollback are not |
| FE-CH-025 | FRP-074 | `taxi/src/platform/adapters/__tests__/backendError.test.js`; `taxi/src/platform/adapters/__tests__/LegacyBackendGateway.test.js`; `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js` | Generic classifier and selected Gateway failure paths are covered; equivalence across all API/Gateway/Redux classifiers is not |
| FE-CH-026 | FRP-075 | `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js`; `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js` | Gateway and driver command boundaries are covered; direct car/user/voting mutation bypasses and their response semantics are not |
| FE-CH-027 | FRP-045 | `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js`; `taxi/src/platform/platform-interface/__tests__/DriverPresentation.test.js` | Driver history projection only; no Passenger archive/history UI consumer or test identified |
| FE-CH-028 | FRP-047 | `taxi/src/platform/map-channel/__tests__/AppInteractionContract.test.js`; `taxi/src/platform/map-channel/__tests__/MapChannel.test.js`; `taxi/src/platform/platform-interface/__tests__/PlatformInterfaceRuntime.test.js`; `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js` | Generic action dispatch and selected Gateway actions are covered; all advertised Passenger actions versus implemented handlers are not exhaustively contract-tested |
| FE-CH-029 | FRP-048 | `taxi/src/platform/adapters/__tests__/DriverMapGateway.test.js`; `taxi/src/platform/adapters/__tests__/FsmTaxiCommandTransport.test.js`; `taxi/src/platform/adapters/__tests__/LegacyPassengerGateway.test.js`; `taxi/e2e/passenger-driver-flow.spec.ts`, `taxi/e2e/standard-order.spec.ts`, `taxi/e2e/voting-order.spec.ts`, `taxi/e2e/offer-order.spec.ts` | Selected Legacy/FSM transport paths and mode journeys are covered; complete deployed per-operation transport parity is not |
| FE-CH-030 | FRP-049 | `taxi/src/platform/platform-interface/__tests__/ReconnectingWebSocketClient.test.js`; `taxi/src/platform/adapters/__tests__/PassengerChannelBoundary.test.js` | Generic WebSocket reconnect and channel boundary only; no Chat gateway/auth/message/readback lifecycle test |
| FE-CH-031 | FRP-050 | `taxi/src/tools/__tests__/passengerSos.test.js`; `taxi/e2e/passenger-sos.spec.ts` | Direct SOS helper and Passenger UI/backend journey coverage; distinct incident dispatch semantics remain a product/backend decision |
| FE-CH-032 | FRP-007 | `taxi/src/platform/adapters/__tests__/LegacyRouteProvider.test.js` | Route provider/fallback only; no test for browser-exposed ORS credential or its scope |
| FE-CH-033 | FRP-051 | None identified | No dedicated token persistence, logout revocation or cross-account storage test |
| FE-CH-034 | FRP-052 | `taxi/src/platform/adapters/__tests__/FsmTaxiCommandTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmOrderSnapshotTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js` | Transport request/config tests exist; public build-time token injection, privilege scope and deployed secret handling are not tested |
| FE-CH-035 | FRP-053 | `taxi/src/platform/adapters/__tests__/FsmOrderSnapshotTransport.test.js`; `taxi/src/platform/adapters/__tests__/FsmDriverSnapshotTransport.test.js`; `taxi/src/platform/platform-interface/__tests__/ReconnectingWebSocketClient.test.js` | WebSocket URL and reconnect mechanics are exercised; query-token exposure/redaction and server log handling are not |
| FE-CH-036 | FRP-054 | None identified | No test asserts auth input/token redaction in Google login logging |
| FE-CH-037 | FRP-056 | None identified | No JSONForm HTML sink or hostile label test identified |
| FE-CH-038 | FRP-057 | None identified | No remote tenant JavaScript selector/allowlist test identified |
| FE-CH-039 | FRP-059 | None identified | No support destination scheme allowlist or opener-isolation test identified |
| FE-CH-040 | FRP-060 | None identified | No malformed `auth_hash` / root-Saga resilience test identified |
| FE-CH-041 | FRP-061 | None identified | No malformed referral-prefill decoding test identified |
| FE-CH-042 | FRP-062 | `taxi/src/tools/logBundle.test.ts`; `legacyLogReasons.test.ts` | Diagnostic bundle/legacy-field manifests are covered; URL query credential redaction is not |
| FE-CH-043 | FRP-095 | None identified | No registration multi-file MIME validation test identified |
| FE-CH-044 | FRP-096 | None identified | No upload size/count boundary test identified |
| FE-CH-045 | FRP-097 | None identified | No upload privacy-flag or server ACL contract test identified |
| FE-CH-046 | FRP-098 | None identified | No upload response schema/missing-ID test identified |
| FE-CH-047 | FRP-099 | None identified | No object-URL create/revoke lifecycle test identified |
| FE-CH-048 | FRP-100 | None identified | No Sandbox JSON import size/schema/depth test identified |
| FE-CH-049 | FRP-128 | None identified | No avatar file type/size/dimension test identified |
| FE-CH-050 | FRP-063 | None identified | No public emulator query-flag/empty-order-gate test identified |
| FE-CH-051 | FRP-111 | None identified | No emulator credential exposure/config validation test identified |
| FE-CH-052 | FRP-112 | `taxi/src/platform/platform-interface/__tests__/compositionRoot.test.js` (adjacent application composition only) | No test that emulator controls are absent from production composition |
| FE-CH-053 | FRP-136 | `taxi/src/tools/driverRouteEmulator.test.ts` (local route engine only) | No test that emulator API mutations are blocked from production backend |
| FE-CH-054 | FRP-137 | `driverRouteEmulator.test.ts` (local route engine only) | No test asserting Check performs no backend mutation |
| FE-CH-055 | FRP-138 | `driverRouteEmulator.test.ts` (local route engine only) | No backend offline readback/lease-expiry test for Stop or crash cleanup |
| FE-CH-056 | FRP-102 | None identified | No dependency-advisory gate test or workflow policy assertion identified |
| FE-CH-057 | FRP-113 | None identified | No trace redaction/retention/access-control test identified |
| FE-CH-058 | FRP-114 | None identified | No public artifact allowlist or generated-directory exclusion test identified |
| FE-CH-059 | FRP-125 | None identified | No gitignore/environment-file guard test identified |
| FE-CH-060 | FRP-121 | None identified | No local fork provenance/maintenance ownership check identified |
| FE-CH-061 | FRP-122 | None identified | No duplicate manifest drift check identified |
| FE-CH-062 | FRP-123 | None identified | No install-script allowlist/policy test identified |
| FE-CH-063 | FRP-124 | None identified | No license metadata completeness/governance test identified |
| FE-CH-064 | FRP-129 | None identified | No regression/advisory test for webpack-dev-server resolved version or reachability |
| FE-CH-065 | FRP-130 | None identified | No PostCSS advisory regression/reachability test |
| FE-CH-066 | FRP-131 | None identified | No minimatch advisory/input-reachability regression test |
| FE-CH-067 | FRP-132 | None identified | No nested loader-utils vulnerable-function reachability test |
| FE-CH-068 | FRP-133 | None identified | No nested cross-spawn process-argument regression test |
| FE-CH-069 | FRP-134 | None identified | No Axios absolute-URL/credential-forwarding regression test |
| FE-CH-070 | FRP-135 | None identified | No micromatch pattern/input-reachability regression test |
| FE-CH-071 | FRP-104 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; minification configuration assertion and emitted-bundle policy check are absent |
| FE-CH-072 | FRP-105 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; CORS origin normalization/effective host policy is not tested |
| FE-CH-073 | FRP-106 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; deployed security response headers are not tested |
| FE-CH-074 | FRP-107 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; public build artifact allowlist/config-copy assertion is absent |
| FE-CH-075 | FRP-108 | None identified | No service-worker unregister/cache-clear policy test identified |
| FE-CH-076 | FRP-109 | None identified | No analytics monkey-patch scope/restore test identified |
| FE-CH-077 | FRP-110 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; sensitive-path cache policy is not tested |
| FE-CH-078 | FRP-115 | `taxi/src/platform/adapters/__tests__/LegacyRouteProvider.test.js` (adjacent local-road-graph route behavior) | Route provider fallback is tested; public mock-data inclusion and actual area-routing data path are not asserted |
| FE-CH-079 | FRP-116 | None identified | No Leaflet package/CDN version consistency check identified |
| FE-CH-080 | FRP-117 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; manifest identity assertion is absent |
| FE-CH-081 | FRP-126 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; app/version metadata consistency assertion is absent |
| FE-CH-082 | FRP-127 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; deterministic repeated-build/tracked-tree cleanliness assertion is absent |
| FE-CH-083 | FRP-139 | A2 pinned build evidence (not a dedicated test file) | Build succeeds; public asset allowlist/reference check is absent |
| FE-CH-084 | FRP-140 | None identified | No package-engine/setup-documentation consistency check identified |

### 10.1 Aggregate result

- **84/84 child tickets** have a test-path disposition.
- Existing test sources are meaningfully related to selected lifecycle, state, command, passenger, route, GPS-diagnostic and logging findings; several tests exercise neighboring components only.
- The most direct feature-level test gaps remain registration/profile/upload, rating, session/account isolation, GPS acquisition/sampler, waiting-time/customer-price mutation, chat, pricing formula/security trust boundaries, emulator production gating, dependency policy and delivery configuration.
- A2 execution evidence is unchanged: Jest **51 suites / 412 tests passed**, TypeScript and Vercel-configured build passed on the pinned SHA. No test was executed as part of this Stage 58 cross-check.
- Test-path presence is not a finding closure. New regression tests belong in a separately approved implementation branch; backend/deployment assertions require their own authoritative evidence.

### 10.2 Inventory count correction

The earlier [Track 1 test-coverage reconciliation](./FRONTEND-TRACK1-TEST-COVERAGE-RECONCILIATION.md) says 50 source unit-test files. The pinned recursive tree and A2 run both show **51** Jest test files/suites and 12 Playwright specs. This is a documentation count correction only; the earlier report's substantive coverage boundaries are unchanged.

## 11. Latest audit-branch isolation check — 2026-12-08

At audit branch HEAD `aa159c51550d9c70f362fc18423ccef93ae56f60`, compared with pinned application baseline `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`:

- Audit branch is 283 commits ahead and 0 behind the pinned baseline.
- The comparison reports 77 changed paths: 76 under `taxi/docs/audit/` and the one previously approved isolated audit workflow `.github/workflows/audit-a2-pinned.yml`.
- Changed paths outside audit documentation and that isolated audit workflow: **0**.

This check includes the Stage 58 all-84 test-path table, the 84 annotations added to Stage 57, the count correction and closure-matrix/plan updates. It confirms that this continuation changed audit documentation only; no application source, test source, package manifest, lockfile, production workflow or deployment configuration was changed. No tests were executed during the continuation.

## 12. Final path-normalization and isolation check — 2026-12-08

After normalizing test references to full repository paths in the Stage 57 child-ticket register and Section 10 above, the audit branch was rechecked at HEAD `82ec53eed86df022b339eeb6d298fc49adaf7984` against `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`:

- 286 commits ahead, 0 behind.
- 77 changed paths: 76 audit documentation files and the single isolated audit workflow `.github/workflows/audit-a2-pinned.yml`.
- No changed path outside `taxi/docs/audit/` and that isolated workflow.
- Stage 57 contains exactly 84 child-ticket test-path annotations; Stage 58 Section 10 contains 84 child-ticket test-path rows. Test references use full repository paths.

No application source or test source was modified. This was a documentation-only continuation; no tests were run.
