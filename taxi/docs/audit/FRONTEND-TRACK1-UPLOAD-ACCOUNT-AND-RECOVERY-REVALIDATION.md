# Track 1 — upload, account-scope and recovery source revalidation

## Scope and baseline

- Repository: `Guseyn9/taxi`
- Source baseline: `main@8cd07c90cc8c9015b8ee230c3b6821aaf2e4cddf`
- Documentation branch: `audit/frontend-inventory`
- Method: static inspection of upload/download API wrappers, registration helpers/saga, profile edit flow and logout/initialization flow.
- No file was uploaded, downloaded, modified, or deleted. No live account/API request, backend ACL inspection, test execution, or build execution was performed.
- No application code, tests, manifests, CI, deployment configuration, priorities, FRP identities, owners, or acceptance criteria were changed.

## 1. FRP-097 — uploaded-file access control and account isolation

**Frontend request construction is source-confirmed; actual authorization and tenant/account isolation remain backend evidence gaps.**

### Evidence

| File | Blob SHA | Evidence |
|---|---|---|
| `taxi/src/API/index.ts` | `58493326b9b5e6b74b016ec2ff65a20572737a25` | `_uploadFile` converts the file to base64 and sends a JSON payload containing `base64` and `u_id`, plus `token`, `u_hash`, and `private: 0`, to `/dropbox/file`. The wrapper is declared with `authRequired: false`. |
| `taxi/src/tools/api.ts` | `30cf0c8e1c9379d51a3b8c2c010027bad73a121c` | `apiMethod` does not automatically append credentials when `authRequired: false`; the upload implementation manually supplies the token/hash/user ID from its data argument. |
| `taxi/src/API/index.ts` | same | `_getImageBlob` and `_getImageFile` POST a file ID to `/dropbox/file/{id}` and are wrapped with the default authenticated `apiMethod`. |
| `taxi/src/state/user/helpers.ts` | `4633f01c651b4bdaa358fb7400347294f22467f4` | Registration upload helpers pass the registration response's credentials and user ID to `API.uploadFile`, then persist returned `dl_id` values into user details. |
| `taxi/src/components/modals/ProfileModal.tsx` | `593fdd5f89989359eb349dd563c512ff4cb29582` | Driver profile upload passes the current user's `u_id` and Redux token/hash to `backendGateway.uploadFile`; existing image IDs are retained and new IDs are collected for the subsequent profile update. |

### Interpretation

The browser sends account-identifying and authentication fields with an upload, but the upload wrapper itself opts out of automatic authentication and sets `private: 0`. These facts warrant explicit backend ACL review; they do not establish that the endpoint is anonymously writable or that another account can read the uploaded object.

The download wrappers use the authenticated API helper, but frontend authentication alone does not establish object-level authorization. The inspected frontend does not prove that the backend verifies the requested `dl_id` belongs to the authenticated user/tenant.

**Disposition:** retain FRP-097 as an external/backend ACL pilot gate. Required evidence: server-side checks for upload identity/token binding, read authorization for each `dl_id`, behavior for mismatched `u_id`, and tests showing one account cannot read another account's private files. Do not label this a confirmed cross-account disclosure from frontend evidence alone.

## 2. Upload recovery — registration can leave partial account/file state

**A frontend recovery gap is source-confirmed. The exact server-side residue and cleanup capability are not established.**

### Evidence

- `taxi/src/state/user/sagas.ts` (`5735fafc553650dfb112ba1fc1c23310df7bae75`):
  - Registration stores the returned token pair in `localStorage['state.user.tokens']` before driver document uploads begin.
  - Driver registration then awaits `uploadRegisterFiles` or `uploadFiles`.
  - A failure in those awaited helpers enters the outer registration catch, dispatches `REGISTER_FAIL`, and logs the error.
  - That catch does not remove the stored token pair or perform a visible compensating cleanup of the account or already-uploaded files.
- `taxi/src/state/user/helpers.ts` (`4633f01c651b4bdaa358fb7400347294f22467f4`):
  - Both upload helpers use `Promise.all`; a single rejected upload rejects the aggregate operation.
  - Earlier successful uploads may already have returned `dl_id` values, but the helper does not implement rollback/delete for those files.
  - The profile update that associates uploaded IDs with user details occurs only after the upload batch succeeds.

### Interpretation

The frontend has no visible saga-level compensation for a partially completed driver registration. A failed upload batch can leave the client in a state where registration has been reported as failed even though an account token pair was already persisted and some upload requests may have succeeded. Whether those files remain orphaned, are cleaned up server-side, or the account can safely resume registration depends on backend behavior not inspected here.

**Disposition:** record as a frontend recovery/consistency gap if this path is not already represented by an existing FRP. Acceptance should cover partial upload success followed by failure: deterministic retry/resume behavior, no duplicate/orphan file accumulation, and a coherent account registration status. Do not invent a new FRP ID in this note.

## 3. Profile document update — retry may upload duplicate files

**A narrower retry issue is source-confirmed for the driver profile modal.**

- In `ProfileModal.tsx`, new document files are uploaded and their returned IDs are accumulated in a local `imagesMap`.
- The profile's `u_details` update is performed after the upload batch completes.
- If that profile update fails, the error is displayed, but the newly returned IDs are not written back into the component's `passportPhoto` / `driverLicensePhoto` state in this path.
- The original entries therefore remain represented as new files (their tuple's first element remains empty). A subsequent submit can upload the same selected files again and receive additional IDs.
- There is no compensating delete for the first batch in the inspected component.

This establishes a duplicate-upload retry path in the frontend flow; whether the backend deduplicates identical files or cleans unused IDs is unknown.

**Disposition:** keep as an explicit frontend recovery observation pending mapping to the existing problem register. A fix/acceptance test should preserve successful upload IDs across profile-update failure or provide server-side idempotency/cleanup, and prove retry does not create duplicate file records.

## 4. Logout and stale client state

**The local logout sequence is source-confirmed; remote revocation semantics are not.**

- `taxi/src/state/user/sagas.ts` removes `state.user.user` and `state.user.tokens` from localStorage before awaiting `API.logout()`.
- `taxi/src/API/auth.ts` defines `logout` as an unauthenticated API wrapper that POSTs to `/logout/?` without adding token/hash to its form body.
- If that request rejects, the saga dispatches `LOGOUT_FAIL`; it does not restore the removed local token pair.
- The initial user saga clears stored tokens if the authorized-user lookup returns no user or throws.

This means local credentials are cleared before remote logout completion, while the outcome of server-side token revocation is not observable from this frontend source alone. The UI/store behavior after `LOGOUT_FAIL` and any server session/cookie semantics require separate verification.

**Disposition:** do not call this a confirmed revocation failure. Keep server-side logout/revocation as an external contract question. The frontend acceptance check should verify that a failed logout request cannot leave authenticated UI state active after local credentials have been removed, and that re-login/reinitialization behaves coherently.

## 5. Explicit evidence boundaries

- `private: 0` is a request field, not proof of effective public visibility; the backend's interpretation was not inspected.
- `authRequired: false` means the frontend helper does not automatically attach credentials. The upload method manually adds token/hash/user ID. It does not by itself prove anonymous access.
- No cross-account file read or write was attempted.
- No claim is made about backend cleanup, file deduplication, token revocation, or tenant ACL implementation.
- Existing FRP IDs and priorities are unchanged. This document supplements the register and earlier P0/P1/location/boarding source reports.
