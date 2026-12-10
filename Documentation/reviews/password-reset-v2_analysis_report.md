# Requirements Review: Password Reset

**User Story**

> As a registered user,  
> I want to reset my password,  
> so that I can access my account if I forget it.

**Review Date:** 2026-06-26  
**Reviewer:** Requirements Review Skill

---

## Issues Found

| # | Severity | Issue |
|---|----------|-------|
| 1 | High | **No acceptance criteria** — The story describes motivation but not verifiable outcomes. It cannot be estimated, built, or tested without additional detail. |
| 2 | High | **Security controls missing** — Token lifetime, single-use links, rate limiting, and anti-enumeration responses are not defined. These are mandatory for password reset. |
| 3 | High | **"Registered user" scope unclear** — Does not state whether email must be verified, whether locked/suspended accounts qualify, or whether SSO-only users are in scope. |
| 4 | Medium | **Flow entry point undefined** — No specification of where reset starts (login page link, mobile app, account settings, support-assisted). |
| 5 | Medium | **Delivery mechanism unspecified** — Email is implied but not stated; alternative channels (SMS, IdP) are not addressed. |
| 6 | Medium | **Post-reset behavior undefined** — Session invalidation, auto-login, and MFA re-verification are not described. |
| 7 | Medium | **Password policy not referenced** — Complexity, length, breach checks, and reuse rules are absent. |
| 8 | Low | **Non-functional gaps** — Accessibility, localization, email failure handling, and audit logging are not mentioned. |

---

## Missing Information

### Functional

- UI trigger and URL for forgot-password.
- Identifier to start reset (email, username, phone).
- Confirmation message wording after submit.
- Reset landing page fields and validation.
- Success path after password change.
- Cancel/abandon behavior mid-flow.
- Support or admin-initiated reset (if any).

### Security & Compliance

- Reset token TTL and single-use policy.
- Rate limits per email, account, and IP.
- Behavior for unknown or mistyped email addresses.
- Handling of unverified, locked, or suspended accounts.
- Password history and breach-list enforcement.
- Security notification on successful password change.
- Audit log retention.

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
4. Should unknown emails get a generic confirmation to prevent enumeration?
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

## Suggested Test Cases

### Happy Path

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

### Account State

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-13 | Unverified email requests reset | Per policy: blocked, allowed, or alternate flow |
| TC-14 | Locked/suspended account requests reset | Per policy: blocked or allowed with constraints |
| TC-15 | SSO-only account attempts local reset | Redirect to IdP or not-applicable message |
| TC-16 | Multiple reset emails in short succession | Token invalidation rules applied consistently |

### UX & Accessibility

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-17 | Empty or invalid email on forgot-password form | Validation error before or on submit |
| TC-18 | Password and confirmation mismatch | Error shown; submit blocked |
| TC-19 | Keyboard-only and screen reader navigation | All steps operable; errors announced |
| TC-20 | Localized UI and email | Correct language for user locale |

### Post-Reset & Failure

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-21 | Password changed successfully | Security notification sent if required |
| TC-22 | Active session on another device after reset | Sessions invalidated or preserved per policy |
| TC-23 | Reset started but never completed | Old password remains valid |
| TC-24 | Email service unavailable during request | Graceful error; no corrupt state |
| TC-25 | Same reset link opened in two tabs | Safe concurrent handling |

---

## Recommended Acceptance Criteria (Draft)

1. **Given** a registered user with verified email on the login page, **when** they submit a forgot-password request, **then** they see a generic confirmation and receive a reset email within [X] minutes.
2. **Given** a valid, unexpired reset link, **when** the user sets a password meeting policy, **then** the password is updated and the link cannot be reused.
3. **Given** a completed reset, **when** the user logs in with the old password, **then** access is denied.
4. **Given** a completed reset, **when** the user logs in with the new password, **then** access is granted per normal login rules (including MFA if applicable).
5. **Given** [N] or more reset requests within [T] minutes, **when** another request is made, **then** rate limiting or CAPTCHA applies.
6. **Given** an invalid or expired token, **when** the user opens the reset link, **then** they see an error and can request a new reset.

---

## Summary

The user story states a valid goal but is **not implementation- or test-ready**. Priority actions: add acceptance criteria, define security rules, clarify account eligibility, and specify post-reset session behavior. Resolving the open questions above will unblock development and Playwright test design.
