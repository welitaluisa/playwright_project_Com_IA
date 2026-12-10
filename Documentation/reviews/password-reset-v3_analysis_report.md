# Requirements Review: Password Reset

**User Story**

> As a registered user,  
> I want to reset my password,  
> so that I can access my account if I forget it.

**Review Date:** 2026-06-26  
**Reviewer:** Requirements Review Skill

---

## Issues found

| # | Severity | Issue |
|---|----------|-------|
| 1 | High | **No acceptance criteria** — The story expresses user value but defines no verifiable outcomes, boundaries, or success conditions. |
| 2 | High | **Security controls absent** — Token expiry, single-use links, rate limiting, and anti-enumeration behavior are not specified. |
| 3 | High | **"Registered user" scope unclear** — Verified email, account status (locked/suspended), and SSO-only users are not addressed. |
| 4 | Medium | **Entry point undefined** — No specification of where the flow starts (login page, mobile app, account settings). |
| 5 | Medium | **Delivery channel unspecified** — Email is implied but not stated; SMS and IdP-managed reset are not ruled in or out. |
| 6 | Medium | **Post-reset behavior missing** — Session invalidation, auto-login, and MFA re-verification are undefined. |
| 7 | Medium | **Password policy not linked** — Complexity, length, breach checks, and reuse rules are not referenced. |
| 8 | Low | **Non-functional gaps** — Accessibility, localization, email failure handling, and audit logging are not mentioned. |

---

## Missing information

### Functional

- UI trigger and URL for forgot-password.
- Identifier to start reset (email, username, phone).
- Confirmation message after submit.
- Reset landing page fields and validation rules.
- Success path after password change.
- Cancel/abandon behavior mid-flow.

### Security & compliance

- Reset token TTL and single-use policy.
- Rate limits per email, account, and IP.
- Behavior for unknown or mistyped email addresses.
- Handling of unverified, locked, or suspended accounts.
- Password history and breach-list enforcement.
- Security notification on successful password change.

### Integration

- Email template and sender configuration.
- Email service outage behavior.
- SSO / social-login-only account handling.
- MFA interaction during and after reset.
- Cross-platform parity (web, mobile, API).

---

## Questions

1. What qualifies as "registered" — is a verified email required?
2. What identifier does the user provide to initiate reset?
3. Is delivery limited to email, or are other channels supported?
4. Should unknown emails receive a generic confirmation to prevent enumeration?
5. What is the reset link validity period, and is it single-use?
6. Which password policy applies to the new password?
7. Are active sessions on other devices invalidated after reset?
8. Is the user auto-logged in after setting a new password?
9. How does MFA behave after a password reset?
10. What rate limits and CAPTCHA rules apply?
11. Can locked or suspended accounts request a reset?
12. What happens for SSO-only users with no local password?
13. Is a security alert email sent when the password changes?
14. Are UI and emails localized for all supported locales?
15. Who can audit reset attempts, and how long are logs kept?

---

## Suggested test cases

### Happy path

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-01 | Verified user requests reset from login page | Generic confirmation shown; reset email with valid link received |
| TC-02 | User opens valid, unexpired reset link | New password form displayed |
| TC-03 | User submits compliant password with matching confirmation | Password updated; success feedback shown |
| TC-04 | User logs in with new password | Login succeeds |
| TC-05 | User logs in with old password after reset | Login denied |

### Security

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-06 | Reset requested for non-existent email | Per policy: generic confirmation or explicit error without data leak |
| TC-07 | Expired reset link opened | Link rejected; option to request new reset |
| TC-08 | Reset link reused after successful change | Link invalid; no further password change |
| TC-09 | Tampered token in URL | Request rejected |
| TC-10 | Rate limit exceeded | Further requests blocked or CAPTCHA required |
| TC-11 | New password fails policy | Inline validation; password not updated |
| TC-12 | New password matches recent history | Rejected with clear message |

### Account state

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-13 | Unverified email requests reset | Per policy: blocked, allowed, or alternate flow |
| TC-14 | Locked/suspended account requests reset | Per policy: blocked or allowed with constraints |
| TC-15 | SSO-only account attempts local reset | Redirect to IdP or not-applicable message |
| TC-16 | Multiple reset emails in short succession | Token invalidation rules applied consistently |

### UX & accessibility

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-17 | Empty or invalid email on forgot-password form | Validation error before or on submit |
| TC-18 | Password and confirmation mismatch | Error shown; submit blocked |
| TC-19 | Keyboard-only and screen reader navigation | All steps operable; errors announced |
| TC-20 | Localized UI and email | Correct language for user locale |

### Post-reset & failure

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-21 | Password changed successfully | Security notification sent if required |
| TC-22 | Active session on another device after reset | Sessions invalidated or preserved per policy |
| TC-23 | Reset started but never completed | Old password remains valid |
| TC-24 | Email service unavailable during request | Graceful error; no corrupt state |
| TC-25 | Same reset link opened in two tabs | Safe concurrent handling |

---

## Recommended acceptance criteria (draft)

1. **Given** a registered user with verified email on the login page, **when** they submit a forgot-password request, **then** they see a generic confirmation and receive a reset email within [X] minutes.
2. **Given** a valid, unexpired reset link, **when** the user sets a password meeting policy, **then** the password is updated and the link cannot be reused.
3. **Given** a completed reset, **when** the user logs in with the old password, **then** access is denied.
4. **Given** a completed reset, **when** the user logs in with the new password, **then** access is granted per normal login rules (including MFA if applicable).
5. **Given** [N] or more reset requests within [T] minutes, **when** another request is made, **then** rate limiting or CAPTCHA applies.
6. **Given** an invalid or expired token, **when** the user opens the reset link, **then** they see an error and can request a new reset.

---

## Summary

The user story states a valid goal but is **not implementation- or test-ready**. Priority actions: add acceptance criteria, define security rules, clarify account eligibility, and specify post-reset session behavior.
