# Track 1 — browser delivery and analytics guard source revalidation

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Frontend source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Scope: targeted revalidation of existing Stage 29 findings and their classification links. This is not a new full security or deployment audit.
- No production URL, Vercel project settings, CDN response, deployed bundle, browser session or live tenant was inspected.
- No application source, tests, manifests, CI or deployment configuration was changed.

## 1. FRP-109 — analytics guard behavior

**Existing finding independently revalidated; no new problem ID is required.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/public/index.html` | Retrieved at pinned source | Loads `external-analytics-guard.js` synchronously in the document head, before the application bundle. |
| `taxi/public/external-analytics-guard.js` | `a9c674584783b9de52080fb0c134580960749d37` | Replaces `window.fetch`, `navigator.sendBeacon`, `XMLHttpRequest.prototype.open/send`, `Element.prototype.setAttribute`, `Node.prototype.appendChild/insertBefore`, and installs a subtree `MutationObserver`. |
| Same | Same | Matching is limited to two patterns: requests to the `gtmpx.com/ga` path and a query parameter matching the Yandex Browser `xtId` pattern. |
| Same | Same | A blocked fetch resolves to a synthetic 204 response; a blocked beacon returns `true`; blocked XHR open/send operations are suppressed. Most installation blocks swallow exceptions without reporting them. |

### Interpretation

The code is a page-wide compatibility workaround, not a general outbound-network restriction and not a security boundary. It changes browser primitives for all application code because it runs before React. Its matching rules are narrow and do not establish protection against alternate hosts, redirects, encodings or other transports.

The synthetic success responses can hide the fact that a request was suppressed. Silent catch blocks also make partial or failed installation difficult to diagnose.

**Disposition:** retain FRP-109 as a source-confirmed compatibility/diagnostics problem. The existing task remains appropriate: identify the third-party behavior being mitigated, remove it at its source if possible, otherwise replace global monkey-patching with a narrowly scoped and tested mechanism. Regression evidence should prove both that the unwanted requests are blocked and that ordinary API, geocoding, map, chat and authentication requests remain unaffected. No priority change is proposed.

## 2. FRP-108 — service-worker cleanup boundary

**Existing finding revalidated; impact remains conditional.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/index.tsx` | `93099f53c46b8943925e62f6afa3495572401b9a` | Calls `serviceWorker.unregister()` after React root rendering. |
| `taxi/src/serviceWorker.js` | `d482dfa006cdbdba4f981acdf5727af7282cd95d` | Registration is optional; the exported `register()` path is not called by this entry point. |
| `taxi/public/service-worker.js` | `939c7984468900179b17aef7c09afa65f1ea3c47` | If activated, deletes every Cache Storage cache visible to the origin on install and activation, unregisters itself, then navigates all controlled window clients. |
| `taxi/src/appCache.ts` | `f7050d8499e16719d3140da4b53c8c32c0197802` | The application startup cleanup separately scopes Cache Storage deletion to named Taxi-related prefixes. |

### Interpretation

The normal application entry point attempts to unregister the service worker, while the custom public worker contains a much broader cleanup path. These are distinct mechanisms. The source proves the broad deletion behavior of the custom worker, but not that it is currently registered or controls production clients.

**Disposition:** retain FRP-108. The open question is whether the public worker is needed or can be removed. If retained, cache deletion must be scoped to Taxi-owned names. Do not claim current production impact without evidence that a client is controlled by this worker.

## 3. FRP-104…110 — repository browser-delivery configuration cross-check

The source was rechecked to validate the existing findings, not to create duplicates.

| Existing FRP | Revalidated source fact | Boundary |
|---|---|---|
| FRP-104 | Root `taxi/vercel.json` sets `WEBPACK_SKIP_MINIFY=true`; the Webpack config disables `optimization.minimize` when that value is true. It also sets `GENERATE_SOURCEMAP=false`. | Repository build configuration only; actual deployed build command/artifact is unverified. |
| FRP-105 | The same root config sets credentialed CORS and an origin value with a trailing slash. | Effective browser/CND behavior is unverified. |
| FRP-106 | The root config contains no declarations for CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy or frame-embedding policy. | Absence from this file does not prove absence at CDN/proxy/dashboard layers. |
| FRP-107 | `taxi/vercel.json`, `taxi/public/vercel.json`, `taxi/src/vercel.json` and `taxi/scripts/vercel.json` have the same blob SHA: `3c33676af3881abd58b8681bcecef89006acafcd`. The build script clears the output folder and copies the public folder before Webpack compilation. | The public copy is included in the build output by the source copy step; actual public URL reachability was not tested. The other copies do not thereby become deployment configuration. |
| FRP-108 | The SPA entry point unregisters the worker; the custom public worker deletes all origin caches if activated. | Actual registration/control remains unverified. |
| FRP-109 | The analytics guard performs the page-wide patches detailed in section 1. | Browser compatibility/runtime effects were not dynamically tested. |
| FRP-110 | Root config applies one-year immutable caching to every `/static/(.*)` path and public stale-while-revalidate caching to `/assets/(.*)` and `/mock/(.*)`. | Whether all deployed static files are immutable and mock data non-sensitive requires artifact/response inspection. |

### Additional exact source observations

- `taxi/public/.vercelignore` exists under the public directory and contains an `.env` pattern; this does not change the separate root `.gitignore` finding already tracked as FRP-125.
- The root `.gitignore` excludes several named `.env.*.local` files and `.env.e2e.local`, but has no general `.env` entry. This remains the existing preventive-control finding FRP-125, not a new credential-exposure claim.
- `taxi/public/manifest.json` still declares the Create React App identity, consistent with FRP-117.
- The source-level build config is not evidence of the exact deployed artifact, headers or Vercel project root.

## 4. Classification and next evidence

- No new FRP IDs are proposed.
- FRP-108 and FRP-109 remain separate: one concerns origin-wide cache deletion by a potentially activated worker; the other concerns global interception of browser network/DOM APIs.
- FRP-104…110 remain separate findings because minification, CORS, response headers, public configuration artifacts, service-worker cleanup, monkey-patching and cache policy have different mechanisms and closure evidence.
- No priority, status, owner or acceptance criterion is changed by this revalidation.
- No tests, build, browser checks, deployed URL requests or CI artifact downloads were performed.

**Next Track 1 action:** finish source-only reconciliation of the remaining FRP public-surface items against their original Stage 30 evidence, then consolidate the frontend-only closure matrix. Production bundle, effective headers, secret rotation and live artifact inspection remain explicit deployment/operations evidence gates, not frontend-source claims.
