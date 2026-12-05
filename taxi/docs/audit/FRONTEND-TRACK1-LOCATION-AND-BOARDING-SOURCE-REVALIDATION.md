# Track 1 — location and boarding authority source revalidation

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Method: static inspection of the exact source files named below and their direct call paths.
- No live GPS session, live API request, credential use, production deployment inspection, test execution, or build execution was performed.
- No application code, tests, manifests, CI, deployment configuration, priorities, FRP identities, owners, or acceptance criteria were changed.

## 1. FRP-090 — ordinary driver GPS publisher

**Finding remains source-supported for the inspected browser application; native/deployed publisher remains outside the evidence boundary.**

### Evidence

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/pages/Driver/Map.tsx` | Retrieved at pinned source | Browser GPS acquisition is inside a one-second interval callback guarded first by `if (!emulatorOrdersEnabled) return` and then by `if (isDriverEmulatorMode) return`. Thus the inspected acquisition path is enabled for the emulator-orders/client-emulator scenario, not as an unconditional ordinary-driver publisher. |
| Same | Same | It calls `navigator.geolocation.getCurrentPosition`, stores accepted points in local React state and localStorage, and rejects a single jump greater than 450 m. |
| Same | Same | The resolved map position is passed to `publishDriverPosition` in a React effect. |
| `taxi/src/tools/driverPosition.ts` | Retrieved at pinned source | `publishDriverPosition` updates an in-memory variable, writes a local diagnostic record, and dispatches a browser `CustomEvent`. It contains no HTTP/API transport. |
| `taxi/src/tools/driverLocationLog.ts` | Retrieved at pinned source | The module records local diagnostic events and raw logs; it does not transmit coordinates to the backend. |
| `taxi/src/platform/adapters/DriverMapGateway.ts` | Retrieved at pinned source | The inspected gateway exposes order lifecycle and route-area actions; no ordinary GPS/location publishing operation is defined in this adapter. |

### Interpretation

The web source demonstrates GPS acquisition and local position propagation for the map/emulator workflow. It does not demonstrate periodic transmission of ordinary driver's live coordinates to the server. The local `driverPosition` event bus and diagnostic log must not be mistaken for a backend location publisher.

This is not proof that no native application, separately deployed service, or backend-side location ingestion exists. Those remain external evidence dependencies.

**Disposition:** retain FRP-090 as an open frontend-source finding for the inspected web client, with the existing cross-layer caveat. Closure requires identifying the actual ordinary-driver publisher in the deployed/native client or documenting that the pilot intentionally has no live location publishing.

## 2. FRP-091 / FRP-092 — local position freshness and transport contract

**The browser source confirms local persistence without a freshness gate in the shared parked-position reader; the backend contract remains unverified.**

- `taxi/src/tools/driverPosition.ts` stores the parked coordinate in localStorage with a `timestamp`, but `loadParkedDriverPosition()` reads only latitude and longitude. It does not read, validate, or expire the timestamp.
- `getDriverParkedPosition()` can therefore return a coordinate persisted by an earlier session with no age bound.
- The ordinary browser GPS callback stores coordinates and timestamp in `gruzvill_last_browser_geolocation`; the inspected map acquisition path limits large single jumps, but the shared parked-position fallback has no age/accuracy policy.
- The source-level local diagnostic log includes a timestamp and position source, but this is not a server request contract.
- This pass did not find or establish a normal-driver GPS POST/PUT/WebSocket publisher in the inspected map, position bus, location log, or DriverMapGateway path.

**Disposition:** retain FRP-091/092 without promoting them into a claim about server persistence. Frontend stale-coordinate behavior is source-confirmed; freshness/accuracy enforcement and backend ingestion/readback remain separate closure evidence.

## 3. FRP-003 / FRP-064 — boarding code validation boundary

**A material distinction was confirmed between local UI pre-validation and server-side lifecycle validation.**

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/tools/driverBoarding.ts` | `ecbb55ee800ac407c0dd1b084bde89a588a72bb5` | `isBoardingCodeAccepted` validates the input format locally. If the order's expected code is absent/invalid, it returns true for any format-valid entered code; its comment explicitly says the backend will check it. |
| `taxi/src/API/order.ts` | `7257befa49daa52dd0a52ec6ab9b4263aa7edadc` | `confirmVotingCode(id, code)` returns a locally constructed `{ code: '200', data: { id, code } }`; it does not make an HTTP request. |
| `taxi/src/API/order.ts` | same | `setOrderState(..., Started, driverCode)` posts to `/drive/get/{id}` and includes `b_driver_code` in the request when supplied. |
| `taxi/src/platform/adapters/DriverMapGateway.ts` | Retrieved at pinned source | In the legacy path, ConfirmBoarding first awaits `backendGateway.confirmVotingCode(...)`, then calls `setOrderState(...Started, boardingCode)` only when `updateState !== false`. In the configured FSM path, the boarding code is sent in the lifecycle command payload. |
| `taxi/src/pages/Order/index.tsx` | `4f0ea78500e561b04f283ac089ce8d5fc5e06ce0` | The caller sets `updateState` false when the current driver state is already `Started`. |
| `taxi/src/components/modals/CardModal.tsx` | `047a7a03abb4ca5c0238c7853eba62ff98035f06` | The card caller uses the common boarding helper and invokes the gateway confirmation path. |

### Consequence and limit

The local helper is only a UX pre-check; it is not authoritative. In the legacy gateway path, the function named `confirmVotingCode` is a local success stub. For the caller path that passes `updateState: false`, the subsequent `setOrderState` request is skipped, so this source path contains no server round-trip for the entered code. The configured FSM path is different: it sends the code in the command payload, but source alone cannot prove server validation.

This confirms a frontend/backend contract dependency, not that a production passenger can be boarded without authorization: the actual server-side enforcement, FSM implementation, and deployed transport configuration were not inspected in this pass.

**Disposition:** keep FRP-003/FRP-064 open as server-authority pilot gates. Require backend evidence that the boarding code is checked server-side for every relevant path, including an order already in `Started`; do not accept local `isBoardingCodeAccepted` or the local `confirmVotingCode` stub as proof of authority. A focused integration test should demonstrate rejection of a wrong code and no state/boarding projection change.

## 4. Boundaries and non-actions

- No backend implementation was inspected or inferred from frontend method names.
- No claim is made that the native/deployed client lacks GPS publishing.
- No live order, PIN, or account was accessed.
- Existing FRP IDs and priorities are retained; this note supplements, rather than replaces, the problem register and earlier GPS/boarding reports.
