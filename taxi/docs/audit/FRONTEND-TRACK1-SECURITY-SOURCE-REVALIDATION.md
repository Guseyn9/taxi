# Track 1 — targeted frontend security source revalidation

## Scope and immutable source baseline

- Repository: `Guseyn9/taxi`
- Frontend source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Method: direct file retrieval and static call-path inspection at the pinned commit. No payload execution, test execution, live tenant request, production bundle inspection or deployment check was performed.
- This is a focused revalidation of the already recorded Stage 44 and Stage 45 findings, not a new full-repository sink search.

## 1. Pricing formula execution — source-confirmed

### Files and exact source objects

| File | Blob SHA | Relevant observation |
|---|---|---|
| `taxi/src/tools/order.ts` | `27eb8dc10140c4e4a76118912ce2166f26a6318f` | `calculateFinalPrice` substitutes values into the formula and calls `eval(formula)`. `updateCompletedOrderDuration` invokes the same helper for completed orders. |
| `taxi/src/tools/convert.ts` | `182cde97013c782a621998089cf35e5b8b70946d` | `convertOrder` delegates to generic `convertTypes`; its explicit conversions cover selected top-level fields and drivers. No formula-specific validation, parsing or sanitization is present in this conversion path. |
| `taxi/src/API/order.ts` | `7257befa49daa52dd0a52ec6ab9b4263aa7edadc` | Order API module imports `convertOrder`; the Stage 44 API-to-conversion path remains the relevant boundary. |
| `taxi/src/components/modals/CardModal.tsx` | `047a7a03abb4ca5c0238c7853eba62ff98035f06` | Imports `calculateFinalPrice` and `calculateFinalPriceFormula`; confirms a UI consumer. |
| `taxi/src/components/modals/RatingModal.tsx` | `50978fddcef36f0afb13dc2825efc82055d56ebf` | Imports the same pricing helper; completed-order rating path remains a second UI consumer. |

### Revalidation result

- The executable sink is not an inference: the helper contains a direct `eval(formula)`.
- The expression is assembled by string replacement from `pricingModel.formula` and option values. The option key is used to construct a regular expression without escaping it; option values are inserted as source text.
- The generic conversion layer does not establish that the formula is safe.
- The source does not establish who can author or modify the formula upstream. Backend/admin authorization remains a separate question and must not be used to downgrade the confirmed frontend sink.
- The two modal consumers and completed-order recalculation mean this is not confined to one isolated UI entry point.

**Status:** source-confirmed frontend code-execution sink; backend formula-authoring authority and production exploitability remain unverified. Stage 44's P1 security gate remains open. No new severity or priority is assigned here.

## 2. Tenant configuration and checkbox HTML sink — source-confirmed path, authority unverified

| File | Blob SHA | Relevant observation |
|---|---|---|
| `taxi/src/config.ts` | `11b0f645600aa1d50c58f1a52d587f3b8b5dffcf` | Startup query parameter `config` is passed to `setConfig`; normalization trims/defaults but does not enforce an allowlist or identifier grammar. `applyConfigName` loads a JavaScript file from the fixed `ibronevik.ru` origin using the selected name in the path. |
| `taxi/src/components/modals/LoginModal/RegisterJSON.tsx` | Not recorded in this pass | Stage 45 reports that registration fields are read from `window.data.site_constants.form_register.value`; not independently re-fetched in this pass. |
| `taxi/src/components/modals/ProfileModal.tsx` | Not recorded in this pass | Stage 45 reports the corresponding profile schema read from `window.data.site_constants.form_profile.value`; not independently re-fetched in this pass. |
| `taxi/src/components/JSONForm/JSONFormElement.tsx` | `48053c3c7c89d6e4ededc61f1d869d6272ccf2b5` | Checkbox labels are passed to `dangerouslySetInnerHTML` after `getCalculation` and `getTranslation`. |
| `taxi/src/components/JSONForm/utils.ts` | `674be9d344016664f027cc6ce9ec7149df574ddc` | `getTranslation` delegates string values to localization `t`; option maps can be read from `window.data`. |
| `taxi/src/localization/index.ts` | `b5c20f94d1293d1d8370c698be63b142e3946978` | Localization module is the translation boundary used by JSONForm. |

### Revalidation result

- The checkbox HTML sink is directly present in source.
- The source chain is consistent with Stage 45's tenant-config provenance analysis; this pass independently rechecked the sink and translation helper, but did not re-fetch the registration/profile form readers or establish their publishing permissions.
- The fixed script origin means this code does not directly accept an arbitrary script hostname. The config-name path is not strictly validated in the frontend source. This pass does not prove path traversal, unintended script resolution, or arbitrary-origin script execution.
- Whether an untrusted party can publish tenant form schemas, translations or executable tenant scripts is not established by this repository evidence.

**Status:** source-confirmed unsafe HTML sink; remote tenant data provenance is supported by Stage 45 but not fully re-fetched here; publisher authority, live payloads, deployed CSP and production exploitability remain unverified. Keep the existing conditional severity wording.

## 3. Sandbox HTML preview — local input path confirmed; remote exploit not established

| File | Blob SHA | Relevant observation |
|---|---|---|
| `taxi/src/Routes.tsx` | `18d4c3c6366b4023ba9a1a9e69171f7d1440199c` | Registers the `/sandbox` route by rendering `<Sandbox />`; this route declaration has no explicit role guard. |
| `taxi/src/platform/platform-interface/navigation/routes.ts` | `5de3f4afda0ab2f06fbcf7bf3fc68a9066dec777` | Registers Sandbox at `/sandbox`. |
| `taxi/src/pages/Sandbox/index.tsx` | `5452fd86499158d5c1dda1fd70aed2980fa48a4d` | Reads settings from localStorage, imports a local JSON file and passes settings to `ConstructorTab`. |
| `taxi/src/components/ConstructorTab/index.tsx` | `4a2f5646cb5be05d3ab4d6d8f471034c6a94a90a` | Maps settings blocks into `Block`. |
| `taxi/src/components/Block/index.tsx` | `4509e492714977b94cb772456e1b7be1a702bce4` | Default block branch renders `<HTML {...props} />`. |
| `taxi/src/components/HTML/index.tsx` | `4cb3b68399d8679566adb310041c8d34f9c45db5` | Passes the supplied string to `ReactHtmlParser`; no sanitizer is visible in this component. |

### Revalidation result

- The local import/localStorage-to-HTML-parser path is source-confirmed.
- The route definition has no explicit route-level authorization guard. This statement is limited to the inspected route declaration; it is not proof that no broader application/session control exists.
- The inspected data path begins with a file imported in the same browser profile or locally stored settings. This pass found no evidence of server-side sharing or attacker-to-victim propagation.
- The installed parser's handling of dangerous attributes and URL schemes was not dynamically tested.

**Status:** local HTML-capable preview surface without a visible sanitizer; remote exploitability and script execution are not established. Retain the low/local-preview qualification from Stage 45.

## 4. Evidence classification and closure boundaries

| Topic | Frontend source status | Evidence still required outside static source |
|---|---|---|
| Pricing formula | Confirmed browser `eval` sink | Backend formula-authoring permissions and production data provenance; remediation requires frontend parser and regression tests |
| Tenant selector | Confirmed executable remote script selection with weak frontend name validation | Tenant namespace/path behavior, publisher permissions, actual live config and deployed controls |
| JSONForm checkbox label | Confirmed `dangerouslySetInnerHTML` sink | Form/dictionary publisher authority, live content, CSP and exploitability in deployed tenant |
| Sandbox | Confirmed local import/storage to HTML parser path and route declaration without explicit role guard | Broader session/role behavior, production route availability and parser behavior under hostile input |

Do not mark a finding live-verified, production-exploitable, backend-confirmed or deployment-closed based on this source pass. Keep the separate frontend, backend and integration tracks.

## 5. Work performed and limitations

- Re-read the exact source files listed above at pinned frontend SHA `8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`.
- Revalidated the principal source sinks and their local call paths.
- No application source, tests, manifests, CI, deployment settings or existing audit registers were modified.
- No tests, builds, browser payloads, production URLs or live tenant configuration were executed or inspected.
- No FRP identity, priority, ownership or acceptance criterion was changed.
