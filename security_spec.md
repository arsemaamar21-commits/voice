# Security Specification — Mekdela Amba University Voice AI Assistant

## 1. Data Invariants
1. **PII Isolation**: `/users/{userId}` stores email addresses and is strictly readable and writable only by the owning verified user (`request.auth.uid == userId`) or a verified administrator.
2. **Role Escalation Prevention**: Admin privileges are never stored on `/users/{userId}`. Only `/admins/{uid}` or the bootstrapped verified admin email (`arsemaamar21@gmail.com` with `email_verified == true`) grants `isAdmin()`.
3. **Knowledge & FAQ Integrity**: `/knowledgeRecords` and `/faqs` are publicly readable for campus and regional discovery, while `create`, `update`, and `delete` are strictly restricted to verified administrators (`isAdmin()`).
4. **Master Gate on Chat Messages**: Messages in `/conversations/{conversationId}/messages/{messageId}` require reading the parent `/conversations/{conversationId}` document to verify `userId == request.auth.uid`.
5. **Immutable Ownership & Server Timestamps**: `createdAt`, `uid`, and `userId` are immutable once created, and all `createdAt` / `updatedAt` timestamps must match `request.time`.
6. **Strict ID & Field Size Guards**: All document IDs match `^[a-zA-Z0-9_\\-]+$` (`<= 128` chars), and all strings enforce explicit `.size()` bounds.

## 2. The "Dirty Dozen" Attack Payloads
1. **Identity Spoofing on User Create**: Authenticated user `alice` creates `/users/bob` with `uid: "bob"` -> **REJECTED** (`uid == request.auth.uid && userId == request.auth.uid`).
2. **Shadow Field Injection**: User creates `/users/{uid}` including an extra key `isAdmin: true` -> **REJECTED** (`keys().hasOnly(...)`).
3. **Unverified Email Spoofing**: Attacker signs in with `email: "arsemaamar21@gmail.com"` and `email_verified: false` to edit `/knowledgeRecords` -> **REJECTED** (`request.auth.token.email_verified == true`).
4. **Non-Admin Knowledge Tampering**: Regular student attempts `create` or `update` on `/knowledgeRecords/{id}` -> **REJECTED** (`isAdmin()` required).
5. **Non-Admin FAQ Deletion**: Regular student attempts `delete` on `/faqs/{id}` -> **REJECTED** (`isAdmin()` required).
6. **PII Blanket List Scraping**: Regular student runs `list` on `/users` -> **REJECTED** (`resource.data.uid == request.auth.uid || isAdmin()`).
7. **Orphaned Message Creation**: User `alice` tries to write a message into `bob`'s conversation `/conversations/bob_conv/messages/m1` -> **REJECTED** (Master Gate `get(/conversations/bob_conv).data.userId == request.auth.uid`).
8. **Immutable Ownership Hijack**: User `alice` updates `/conversations/alice_conv` to change `userId` to `bob` -> **REJECTED** (`incoming().userId == existing().userId`).
9. **Client Timestamp Forgery**: User creates `/conversations/c1` with backdated `createdAt` (`!= request.time`) -> **REJECTED**.
10. **ID Poisoning**: User attempts to create `/conversations/` with a 400-char ID or `/` characters -> **REJECTED** (`isValidId()`).
11. **Value Poisoning / Oversized Payload**: User creates `/questionLogs/q1` with a 50KB `question` string -> **REJECTED** (`question.size() <= 800`).
12. **Non-Admin Analytics Scraping**: Regular student runs `list` on `/questionLogs` to read other users' questions -> **REJECTED** (`isAdmin()` required).
