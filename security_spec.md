# SOLVLABS Firestore Security Specification

## 1. Data Invariants
1. **Enquiries PII Isolation**: Visitors may `create` a valid enquiry with `status: 'new'` and `privacyAccepted: true`, but may NEVER `get`, `list`, `update`, or `delete` any enquiry. Only verified admins may read/manage enquiries.
2. **Temporal Integrity**: `createdAt` and `updatedAt` must equal `request.time` on creation; `createdAt` is immutable on update and `updatedAt` must equal `request.time`.
3. **Publication Gating**: Public visitors may only `get` or `list` `projects` and `team` documents where `status == 'published'`. Drafts and all mutations require a verified admin.
4. **Admin Integrity**: `admins/{uid}` is never writable from client SDKs. Every admin check requires `request.auth.token.email_verified == true`.
5. **Strict Schema & Bounds**: Every string has `.size()` caps, every array is bounded (`technologies.size() <= 12` with first-element type check), URL fields only allow empty strings or `https://` URLs, and unknown shadow fields are rejected via `keys().hasOnly(...)` and `diff().affectedKeys().hasOnly(...)`.
6. **ID Poisoning Guard**: Every single-document target path variable passes `isValidId()` (`^[a-zA-Z0-9_\\-]+$`, length `<= 128`).

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Unauthenticated Enquiry Read**: GET `/enquiries/enq1` without auth -> `PERMISSION_DENIED`.
2. **Non-Admin Authenticated Enquiry List**: LIST `/enquiries` as signed-in non-admin -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Enquiry Create**: CREATE `/enquiries/enq2` with extra key `isAdmin: true` -> `PERMISSION_DENIED`.
4. **Status Forgery on Enquiry Create**: CREATE `/enquiries/enq3` with `status: 'replied'` instead of `'new'` -> `PERMISSION_DENIED`.
5. **Client Timestamp Spoof on Enquiry Create**: CREATE `/enquiries/enq4` with `createdAt` set to a past timestamp -> `PERMISSION_DENIED`.
6. **Privacy Bypass on Enquiry Create**: CREATE `/enquiries/enq5` with `privacyAccepted: false` -> `PERMISSION_DENIED`.
7. **Oversized Description Attack**: CREATE `/enquiries/enq6` with 5000-character `description` -> `PERMISSION_DENIED`.
8. **ID Poisoning**: CREATE `/enquiries/${'a'.repeat(140)}` -> `PERMISSION_DENIED`.
9. **Spoofed Admin Email (Unverified)**: LIST `/enquiries` with matching email but `email_verified: false` -> `PERMISSION_DENIED`.
10. **Self-Assigned Admin Record**: CREATE `/admins/${uid}` as non-admin -> `PERMISSION_DENIED`.
11. **Draft Project Leak**: GET `/projects/proj1` where `status == 'draft'` as public visitor -> `PERMISSION_DENIED`.
12. **Immutable Field Tampering**: UPDATE `/projects/proj1` changing `createdBy` or `createdAt` as admin -> `PERMISSION_DENIED`.
13. **Value Poisoning on Update**: UPDATE `/enquiries/enq1` setting `status: 123` (non-string) -> `PERMISSION_DENIED`.
14. **JavaScript URL Injection**: CREATE `/team/t1` with `imageUrl: 'javascript:alert(1)'` -> `PERMISSION_DENIED`.
