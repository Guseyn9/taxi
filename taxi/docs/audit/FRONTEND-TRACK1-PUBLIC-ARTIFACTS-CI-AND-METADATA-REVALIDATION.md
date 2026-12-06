# Track 1 — public artifacts, CI traces and release metadata revalidation

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Frontend source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Scope: reconcile existing Stage 30 observations for FRP-113…118, FRP-125…127, FRP-139 and FRP-140 against the pinned source. No new broad inventory was started.
- No live deployment, production bundle, GitHub Actions artifact download, browser session, external consumer or deployment dashboard was inspected.
- No application source, test, CI, manifest, package or deployment file was modified.

## 1. FRP-113 — CI traces and artifact retention

**Finding remains open; current source contains partial mitigation, not full closure.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/playwright.config.ts` | `b77447387b312cbb10dc145804a316f4b5b4b7ef` | Global `trace: retain-on-failure`, `screenshot: only-on-failure`, `video: retain-on-failure`. CI enables retries. |
| Same | Same | `setup` project explicitly disables trace/screenshot/video. `passenger-driver-flow` explicitly disables trace, with a comment explaining that its trace contained passenger and driver session tokens. |
| `taxi/e2e/reporters/stripSetupErrorContext.ts` | `937ef46996c64abbdaf0ea035023bde2a79b0175` | A custom reporter removes the `error-context` page snapshot attachment for the `setup` project and deletes the corresponding file before downstream reporters run. |
| `.github/workflows/e2e.yml` | `98ef207a2b610ed496d0e4f53abf42adcc4420f6` | CI uploads `playwright-report/` and `e2e-results/` on every outcome; retention is seven days. |

### Interpretation

The source has been hardened since the original Stage 30 evidence: setup traces/media are disabled; the setup page snapshot is removed before HTML/JSON reporting; and the known token-bearing `passenger-driver-flow` trace is disabled.

However, tracing remains enabled globally for the other E2E projects and failure artifacts are still uploaded. The source proves the capture and retention configuration, but it does not prove that every retained trace contains a token. The historical Stage 30 report documented actual retained trace ZIPs in run #178; their current availability/content and current artifact access policy were not checked here.

**Disposition:** keep FRP-113 open, with partial source mitigation recorded. Closure requires inspecting representative retained traces from projects that still record them, proving secrets are absent or sanitized, reviewing artifact access/retention, and confirming that the mitigation applies to all projects that can carry authenticated state. Do not state that every artifact contains a token.

## 2. FRP-114 — internal and development files under public/

**Source finding revalidated.**

The pinned CRA build script copies the contents of `taxi/public/` into the build output. The public tree contains the seven `FIX_REPORT_*.txt` reports recorded in Stage 30, plus documentation/configuration/development files including `blocks.md`, `changelog.md`, `json-form.md`, `readme.md`, `tsconfig.json`, `pre-build.js`, `.editorconfig`, `.eslintrc.json`, `.vercelignore` and a `vercel.json` copy.

The source copy step supports the conclusion that these files enter the generated build directory. It does not by itself prove the final hosting layer serves every dotfile or file URL publicly.

**Disposition:** FRP-114 remains open. The appropriate closure evidence is a deliberate public-directory allowlist plus inspection of the actual generated/deployed artifact and HTTP reachability. No new ID.

## 3. FRP-115 — Agadir mock routing data

**Source finding revalidated; JSON and OSM files have different use status.**

| File | Blob SHA | Size from GitHub content response |
|---|---|---:|
| `taxi/public/mock/agadir.json` | `3346c0a7ae87d8a5cc4dce2000311ec7c74b22c2` | 9,128,514 bytes |
| `taxi/public/mock/agadir.osm` | `861eb272acdc0c54dbde90a80dbb1eecfe05ed30` | 58,997,779 bytes |
| `taxi/src/API/way.ts` | `0046ec47f32c123a70739a9fd6e4cc9da5e3d021` | `getArea()` requests `/mock/agadir.json`; `getAreaFromXML()` requests `/mock/agadir.osm`. `getAreasIdsBetweenPoints()` returns only `[0]`, and `getArea(id)` ignores its argument. |

Stage 30's call-site review found no call to `getAreaFromXML()`. The JSON graph is on the active route/road-graph path; the OSM file is a candidate unused artifact, but a complete deployment/operations consumer search was not established in this pass.

**Disposition:** retain FRP-115. Keep the JSON graph only while the current browser routing path requires it; assess compression/transfer and mobile cold-start cost. Do not remove the OSM file until the full runtime, deployment and operational reference check is complete. No claim of sensitive personal data is made.

## 4. FRP-116…118 — CDN version, manifest and stale WhatsApp constants

| FRP | Source evidence | Disposition |
|---|---|---|
| FRP-116 | `taxi/package.json` declares Leaflet `^1.9.4`; `taxi/public/index.html` loads Leaflet CSS from unpkg `1.6.0`. The external JS tag is commented out. | Keep open as version skew for CSS/assets and CDN dependency; do not describe a second active Leaflet JS runtime. |
| FRP-117 | `taxi/public/manifest.json` declares `React App` / `Create React App Sample` and starter icons/metadata. | Keep open as install/PWA identity mismatch. |
| FRP-118 | `taxi/src/constants.ts` defines `WHATSAPP_BOT_URL` as a localhost endpoint and a short key literal. Stage 30 located the key only in commented-out code in the registration/login area; no active request path was established. | Keep as stale/dead configuration hygiene. The literal is not classified as a live production credential from current evidence. |

## 5. FRP-125…127 — environment ignore rules and build metadata

### FRP-125

The pinned `taxi/.gitignore` excludes selected named local environment files and `.env.e2e.local`, but has no general `.env` / `.env.production` exclusion. A recursive listing of the pinned Git tree found no tracked path matching `.env` or `.env.*`.

**Disposition:** preventive-control gap remains open. Explicitly distinguish this from an actual tracked-secret finding: no tracked environment file was found in this pinned tree.

### FRP-126

The pinned source declares inconsistent app/version metadata:
- `taxi/package.json`: name `taxi-driver`, version `0.1.20`;
- `taxi/src/version.json`: name `taxi-app`, version `0.1.22`;
- `taxi/src/constants.ts`: app name `taxi-web`;
- `taxi/public/index.html`: title `Taxi App`;
- `taxi/public/manifest.json`: generic CRA identity.

**Disposition:** retain FRP-126. It concerns the missing authoritative release identity/version source and consistency across metadata surfaces. FRP-117 remains distinct because it is specifically the installed-web-app manifest content.

### FRP-127

`taxi/package.json` defines `prestart` and `prebuild` lifecycle hooks; platform-specific start/build scripts also invoke `pre-build.js`. The script writes a new timestamp directly into tracked `taxi/src/version.json`.

**Disposition:** retain FRP-127. The mutation mechanism is source-confirmed. Whether a specific CI command leaves a dirty checkout depends on the exact npm lifecycle path and must be demonstrated with a clean-tree build test; no build was run here.

## 6. FRP-139 — custom UI assets

The pinned public directory contains:
- `custom-ui-fixes.css`, 9,743 bytes;
- `custom-ui-fixes.js`, an 18-byte empty stub.

Stage 30 found no reference in the reviewed HTML or source call sites. A complete repository-wide and external/deployment consumer search was not completed in this pass.

**Disposition:** retain FRP-139 as a candidate unused-public-asset finding. Do not remove the files or mark the finding closed until a complete reference check establishes that no runtime injection, deployment script or external consumer depends on them.

## 7. FRP-140 — Node.js setup documentation mismatch

The pinned `taxi/package.json` declares `engines.node = 24.x`. The public `taxi/public/readme.md` says Node.js up to version 14 inclusive. The README file is itself under `public/` and is copied by the public-folder build step.

**Disposition:** retain FRP-140. The documentation/package mismatch is source-confirmed; the actual Node version used by each developer/CI/deployment environment was not verified here.

## 8. Consolidated disposition

| FRP | Result of this pass | Closure still requires |
|---|---|---|
| 113 | Partial mitigation found; still open | Inspect remaining authenticated traces/artifacts, secret sanitization and access controls |
| 114 | Public-folder copy path and internal files confirmed | Build/deployed artifact allowlist and reachability check |
| 115 | JSON active path; OSM loader exists but call site not established | Complete OSM consumer check; transfer/performance decision for JSON |
| 116 | Leaflet JS package/CSS CDN version skew confirmed | Align version and smoke-test map assets |
| 117 | Generic manifest identity confirmed | Correct metadata and verify installed-app display |
| 118 | Localhost URL/key constants confirmed; active usage not established | Prove dead or configure through appropriate runtime boundary |
| 125 | Ignore-rule gap confirmed; no tracked env file found in pinned tree | Add preventive rules and inspect repository history/secret scanning |
| 126 | Conflicting app/version metadata confirmed | Define authoritative source and consistency test |
| 127 | Tracked version timestamp mutation confirmed | Clean-checkout repeat build test and deterministic generated metadata |
| 139 | Candidate assets present; empty JS stub confirmed | Complete repository/external consumer check |
| 140 | Node 14-or-earlier docs vs Node 24 engine confirmed | Align documentation and verify CI/developer runtime |

No IDs were added, removed or renumbered. No priority was changed. No remediation or tests were performed. FRP-113 is the only item in this set for which this pass identifies a partial source mitigation; it is not closed.
