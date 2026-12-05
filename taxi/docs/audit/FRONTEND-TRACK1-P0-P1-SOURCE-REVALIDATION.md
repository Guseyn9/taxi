# Track 1 — P0/P1 frontend source revalidation: browser credentials and emulator controls

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Method: static inspection of exact source files and call paths. No credential values are reproduced in this report. No authentication attempt, API mutation, production bundle inspection, live tenant request, or test/build execution was performed.
- This pass focuses on the P0/P1 register items whose frontend source can be revalidated without backend/deployment evidence. It does not change priorities or FRP identities.

## 1. FRP-052 — shared FSM Bearer token can enter browser bundle

**Source-confirmed mechanism; production secret configuration and privileges unverified.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/config/env.js` | `09ec03c5bd6a30cac971874863b4d7d4384478c3` | Every environment key matching `REACT_APP_*` is copied into the client environment and serialized for Webpack DefinePlugin. |
| `taxi/src/platform/adapters/FsmTaxiCommandTransport.ts` | `af8c0d5219efdae7513b33e543d3ea87304a7960` | Reads `REACT_APP_FSM_API_TOKEN` and sends it as an HTTP Bearer token. |
| `taxi/src/platform/adapters/FsmCommandStatusTransport.ts` | `f7d5902a8af10410a8bc88ff17a5275a61ea7123` | Reads the same environment token for command-status requests. |
| `taxi/src/platform/adapters/FsmOrderSnapshotTransport.ts` | `44a9ed45659945e630e453fe1b29944a0b5eea39` | Reads the same environment token for snapshot requests and can place it in the WebSocket query string when configured. |
| `taxi/src/platform/adapters/FsmDriverSnapshotTransport.ts` | Not recorded in this pass | Stage 26 and the adapter's environment declarations identify the same variable for driver snapshot requests; full blob evidence not independently captured here. |

The repository's `PLATFORM_INTERFACE_RUNTIME.md` explicitly documents that this variable enters the browser build and is suitable only for a test environment. This is a source/build-system fact, not evidence that a production value is currently configured.

**Disposition:** retain FRP-052 as a P0 pilot gate exactly as the register states. Required external evidence remains the actual Vercel/build environment variable inventory, deployed bundle inspection, token scope/privileges, and revocation/rotation confirmation. Do not claim a live production credential leak without those facts.

## 2. FRP-111 — emulator account credentials embedded in frontend source

**Source-confirmed credential exposure; credential validity and backend scope unverified.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/components/DriverEmulatorPanel/browserEmulator.ts` | `b3519f88f80f7f71b93cfdbe4c15aa5225b73ed2` | Contains hard-coded emulator driver account login/password records and a manager account login/password record. Values intentionally omitted from this report. The same module contains an authentication flow that posts those credentials to the configured legacy API and exchanges the resulting auth hash for a token pair. |

The source proves that credential strings are distributed as part of the frontend source/build input. It does not prove that the credentials still work, what roles they hold, whether they are production or test accounts, or which backend tenant accepts them.

**Disposition:** keep FRP-111 open as the existing P0 pilot gate. Treat the embedded credentials as exposed and rotate/revoke them through the account/backend administrator. Do not test them against a live system as part of this frontend-only pass.

## 3. FRP-112 / FRP-136 / FRP-137 / FRP-138 — browser emulator is wired into ordinary app UI and can issue backend requests

**Frontend reachability and mutation-capable request paths are source-confirmed; production deployment and backend effects remain unverified.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/components/Header/index.tsx` | `947fa7c2cd425730e9ae013565d25e43b99be731` | Adds emulator menu entries based on whether the current route is a driver area. The non-driver area branch exposes the driver emulator menu; the driver-area branch exposes the client emulator menu. The inspected menu construction does not require an authenticated role before adding the non-driver emulator entry. |
| `taxi/src/components/Header/index.tsx` | same | Renders `DriverEmulatorPanel` in the normal Header tree. The panel is not conditionally removed by a production-build flag in this component. |
| `taxi/src/components/DriverEmulatorPanel/index.tsx` | `7ca744356e0597d822e88e9ae9adfc1a5a930d74` | Exposes Start, Stop and Check actions and delegates them to the browser emulator implementation. |
| `taxi/src/components/DriverEmulatorPanel/browserEmulator.ts` | `b3519f88f80f7f71b93cfdbe4c15aa5225b73ed2` | Contains direct browser `fetch` requests to the legacy API, login/token acquisition, and driver/client emulator workflows. The client emulator contains created-order cleanup logic; the driver emulator has lifecycle and location workflows. |
| `taxi/src/tools/emulatorMode.ts` | `36ea4b6970b148edefd4269d3886d9a34d2f05c0` | Emulator running state and associated identities/order IDs are stored in browser localStorage. This is a browser-side mode flag, not a server authorization boundary. |

### Important limits

- A source-visible UI and direct mutation-capable API client do not prove that a production deployment includes the same bundle or that the hard-coded accounts remain valid.
- The exact effect of each Check action and whether all check paths mutate state require a narrower method-by-method review. This pass does not independently establish every Check side effect.
- The source cannot establish whether backend environment/role restrictions reject emulator requests against production data.
- The existing P0/P1 classifications are retained; this pass does not promote or downgrade them.

**Disposition:** FRP-112 and FRP-136 remain production-gating dependencies pending production bundle/reachability and backend target evidence. FRP-137 remains open pending exact Check-call-path proof and a read-only assertion. FRP-138 remains open pending server-owned session cleanup/lease expiry and verified offline readback. Do not collapse these into one ticket: UI exposure, mutation capability, Check semantics and stop/cleanup semantics have distinct closure evidence.

## 4. FRP-054 — Google authentication input is logged

**Source-confirmed logging statement; browser log capture/retention unverified.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/API/auth.ts` | `dab4de4df98c15119d91b0cc19efa3377de99632` | The `_googleLogin` implementation logs the complete `auth` object. The input type includes an auth hash and registration/profile fields; the same flow exchanges the hash for API tokens. |

**Disposition:** keep FRP-054 open. Remove sensitive-object logging and test that credential/profile fields do not reach logs. No assertion is made about whether a deployed browser log was captured or retained.

## 5. FRP-007 — OpenRouteService key in source

The existing register records a hard-coded browser-source key. This pass independently located the literal in `taxi/src/API/index.ts` at the pinned source through repository search, but did not retrieve the complete file or establish the key's current validity, quota, restrictions or billing scope.

**Disposition:** source exposure remains the basis of the finding. Key rotation/restriction and provider-console evidence remain outstanding. Do not reproduce the key in audit documents or user-facing output.

## 6. P0/P1 boundaries not closed by this pass

The following remain cross-layer, runtime or deployment dependencies and are not reclassified as frontend-only defects:

- FRP-003 / FRP-064: PIN authority and live backend acceptance.
- FRP-028: server enforcement of role, order ownership and lifecycle preconditions.
- FRP-063: production reachability and backend authorization of the emulator query flag.
- FRP-065 / FRP-066: canonical offer-mode contract and actual Morocco tenant currency configuration.
- FRP-090: whether a native/deployed location publisher exists outside the inspected web source.
- FRP-097: actual backend ACL behavior for uploaded files.
- FRP-105 / FRP-106 / FRP-110: effective deployed CORS, security headers and cache policy.
- FRP-112 / FRP-136 / FRP-137 / FRP-138: production bundle inclusion, backend target restrictions, Check side effects and server cleanup/readback.
- FRP-129…135: dependency advisory matches are not proof of reachable exploitable code paths.

## 7. Work performed and limitations

- Re-read source at the pinned SHA for the build environment filter, FSM transports, Header emulator entry points, browser emulator module, emulator state helper and Google auth flow.
- Used source-level evidence only. Did not access live credentials, invoke any account, submit API mutations, inspect deployed bundles or production headers, or execute tests/builds.
- Did not change application code, tests, manifests, CI, deployment configuration, priorities, FRP IDs, ownership or acceptance criteria.
- This note supplements the existing register and source reports; it does not replace them.
