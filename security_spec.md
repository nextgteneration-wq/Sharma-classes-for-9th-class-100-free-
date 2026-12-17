# Security Specification – Class 9 Complete Study – Smart Learning

## 1. Data Invariants
1. **PII Isolation**: User profiles (`/users/{userId}`) contain `email` and `displayName` and are strictly readable only by the owning authenticated user (`request.auth.uid == userId`) or a verified admin. Non-admin users can never `list` `/users`.
2. **Master Gate for Student Subcollections**: A `testAttempt` or `bookmark` under `/users/{userId}` can only be created if the parent `/users/{userId}` profile document exists, `request.auth.uid == userId`, `request.auth.token.email_verified == true`, and `incoming().userId == request.auth.uid`.
3. **Immutable Scorecards**: Once a `testAttempt` is created, it cannot be updated to inflate scores (`allow update: if false;`).
4. **Admin-Only CMS Writes**: Only verified administrators (`email_verified == true` and either bootstrapped email `bijnor10@gmail.com` or existing `/admins/{uid}` record) can create, update, or delete documents in `cms_subjects`, `cms_chapters`, `cms_quizzes`, `cms_boards`, and `admins`.
5. **Published-Only Public Reads**: Public/student list queries on `cms_*` collections are rule-enforced to only return documents where `resource.data.isPublished == true` (unless the requester is a verified admin).
6. **Temporal Integrity & Path Hardening**: Every document ID path variable is validated by `isValidId()`, every string has explicit `.size()` bounds, arrays are strictly size-bounded, and timestamps (`createdAt`, `updatedAt`, `completedAt`) must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on User Create**: Authenticated user `uid_A` tries to create `/users/uid_A` with `{ uid: "uid_B", ... }`. -> `PERMISSION_DENIED`.
2. **Self-Admin Privilege Escalation**: Non-admin user tries to create `/admins/uid_A` or inject `{ isAdmin: true }` shadow field into `/users/uid_A`. -> `PERMISSION_DENIED`.
3. **Email Spoofing Attack**: Unverified account with `email: "BIJNOR10@gmail.com"` and `email_verified: false` tries to write to `/cms_subjects/math`. -> `PERMISSION_DENIED`.
4. **PII Blanket Read**: User `uid_A` attempts `get` on `/users/uid_B` or `list` on `/users`. -> `PERMISSION_DENIED`.
5. **Shadow Field Injection on Profile Update**: User `uid_A` updates `/users/uid_A` with `{ preferredMedium: "hi", role: "admin" }`. -> `PERMISSION_DENIED`.
6. **Scorecard Tampering**: Student `uid_A` attempts to `update` `/users/uid_A/testAttempts/att_1` to change `score` from `4` to `10`. -> `PERMISSION_DENIED`.
7. **Orphaned Subcollection Write**: User `uid_C` (without an existing `/users/uid_C` profile) tries to create `/users/uid_C/testAttempts/att_1`. -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Attacker attempts to create `/cms_chapters/../../evil_id` or a 300-character ID. -> `PERMISSION_DENIED`.
9. **Resource Poisoning (Denial of Wallet)**: Admin or user attempts to write a 10KB string into `displayName` or `titleEn`, or an array with 50 items into `boards`. -> `PERMISSION_DENIED`.
10. **Client Timestamp Forgery**: User submits `createdAt: "2020-01-01T00:00:00Z"` instead of `serverTimestamp()`. -> `PERMISSION_DENIED`.
11. **Unpublished CMS Scraping**: Non-admin student queries `/cms_chapters` without `where('isPublished', '==', true)` to read draft chapters. -> `PERMISSION_DENIED`.
12. **Immutable Field Overwrite**: Student attempts to change `chapterId` or `userId` while updating `/users/uid_A/bookmarks/bm_1`. -> `PERMISSION_DENIED`.
