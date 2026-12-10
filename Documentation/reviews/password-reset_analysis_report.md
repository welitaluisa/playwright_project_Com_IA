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
| 1 | High | **No acceptance criteria** — The story states intent but defines no observable outcomes, success conditions, or boundaries. It cannot be signed off or tested as written. |
| 2 | High | **"Registered user" is underspecified** — Unclear whether the user must have a verified email, active (non-suspended) account, or SSO-only identity. Password reset may not apply to all "registered" users. |
| 3 | Medium | **Entry point not defined** — No mention of where reset starts (login page link, account settings, support-initiated flow, mobile app). |
| 4 | Medium | **Delivery mechanism missing** — Assumes email reset but does not state it. SMS, authenticator, or security-question flows are not ruled in or out. |
| 5 | Medium | **Security behavior unspecified** — Token/link expiry, single-use links, rate limiting, and account enumeration prevention are not addressed. |
| 6 | Medium | **Post-reset behavior unclear** — Whether existing sessions are invalidated, whether the user is auto-logged in, and whether MFA must be re-enrolled are undefined. |
| 7 | Low | **Password policy not referenced** — New password rules (length, complexity, history, breach checks) are not linked to this story or a global policy. |
| 8 | Low | **Accessibility and localization** — No mention of screen-reader support, error message clarity, or translated emails/UI. |

---

## Missing Information

### Functional

- Forgot-password trigger (UI label, URL, deep link).
- Identifier required to start reset (email only, username, phone).
- Confirmation message after request (generic vs. specific).
- Reset link destination (web page, deep link to app).
- Form fields on reset page (new password, confirm password).
- Success path after password change (redirect to login vs. auto-login).
- Whether user can cancel an in-progress reset.
- Support/admin override flow (if any).

### Non-Functional / Security

- Reset token TTL (e.g., 15 minutes, 1 hour, 24 hours).
- Maximum reset requests per email/IP per time window.
- Behavior for unregistered or mistyped email addresses.
- Behavior for deactivated, locked, or pending-verification accounts.
- Password history rules (cannot reuse last N passwords).
- Notification email when password is successfully changed.
- Audit logging requirements.

### Integration

- Email template content and branding.
- Dependency on email service availability and retry behavior.
- Compatibility with social login / SSO-only accounts.
- Multi-factor authentication interaction during or after reset.

---

## Questions

1. **Who qualifies as "registered"?** Must the email be verified before reset is allowed?
2. **What identifier does the user provide?** Email address only, or also username/phone?
3. **How is the reset link delivered?** Email only, or are SMS/backup codes supported?
4. **What should happen if the email is not found?** Show a generic success message to prevent enumeration, or an explicit error?
5. **How long is the reset link valid?** And is it single-use?
6. **What password rules apply?** Reference existing policy or define inline for this feature.
7. **After reset, are other sessions logged out?** Across web, mobile, and API tokens?
8. **Is the user logged in automatically** after setting a new password, or redirected to login?
9. **How does MFA interact with reset?** Re-verify MFA device, temporarily disable MFA, or require MFA on next login only?
10. **Are there rate limits?** Per email, per IP, CAPTCHA after N attempts?
11. **What happens for locked/suspended accounts?** Block reset, allow reset but keep lock, or route to support?
12. **Is there a "remember this device" or trusted-device impact** after password change?
13. **Mobile vs. web parity** — Same flow and copy on all platforms?
14. **Compliance requirements** — GDPR data minimization in emails, retention of reset audit logs?

---

## Suggested Test Cases

### Happy Path

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-01 | Registered user with verified email requests password reset from login page | Generic confirmation shown; reset email received with valid link |
| TC-02 | User opens reset link within validity window | Reset password form displayed |
| TC-03 | User submits valid new password matching confirmation | Password updated; success message; user can log in with new password |
| TC-04 | User logs in with old password after successful reset | Login fails with appropriate error |
| TC-05 | User logs in with new password after reset | Login succeeds |

### Security & Abuse

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-06 | Request reset for non-existent email | Generic confirmation (no account enumeration) OR documented explicit error per product policy |
| TC-07 | Reuse reset link after successful password change | Link invalid; user prompted to request new reset |
| TC-08 | Open reset link after expiry | Link invalid; clear message to request new link |
| TC-09 | Exceed rate limit for reset requests | Further requests blocked or CAPTCHA required; no email flood |
| TC-10 | Submit new password that violates policy | Inline validation errors; password not changed |
| TC-11 | Submit password matching recent history (if policy exists) | Rejected with clear message |
| TC-12 | Tampered or forged reset token in URL | Request rejected; no password change |

### Account State Edge Cases

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-13 | Unverified email account requests reset | Behavior per policy: blocked, allowed with warning, or verification email sent instead |
| TC-14 | Locked/suspended account requests reset | Per policy: blocked with support message or reset allowed |
| TC-15 | SSO-only account (no local password) | Reset unavailable or redirected to IdP password flow |
| TC-16 | Multiple reset requests in short succession | Only latest token valid, or all valid until used—per defined rule |

### UX & Accessibility

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-17 | Empty or invalid email on forgot-password form | Validation error before submit |
| TC-18 | Mismatched password / confirm on reset form | Error shown; submit blocked |
| TC-19 | Reset flow via keyboard only + screen reader | All steps operable; errors announced |
| TC-20 | Reset email and pages in supported locales | Correct language and encoding |

### Post-Reset & Notifications

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-21 | Password successfully changed | Security notification email sent (if required) |
| TC-22 | Active session on another device after reset | Session invalidated OR remains per policy—must be explicitly defined |
| TC-23 | User requests reset but never completes | Old password still works until reset completes |

### Integration / Failure

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-24 | Email service down during reset request | User sees graceful error; no partial state corruption |
| TC-25 | User clicks reset link twice in parallel tabs | Idempotent or second attempt fails safely |

---

## Recommended Acceptance Criteria (Draft)

Use these as a starting point for refinement with product and security stakeholders:

1. **Given** a registered user with a verified email on the login page, **when** they click "Forgot password?" and submit their email, **then** they see a generic confirmation message and receive a reset email within [X] minutes.
2. **Given** a valid, unexpired reset link, **when** the user sets a new password that meets the password policy, **then** the password is updated and the reset link cannot be reused.
3. **Given** a successful password reset, **when** the user attempts login with the old password, **then** login is denied.
4. **Given** a successful password reset, **when** the user logs in with the new password, **then** login succeeds.
5. **Given** more than [N] reset requests from the same email/IP within [T] minutes, **when** another request is made, **then** the system rate-limits or requires CAPTCHA per security policy.
6. **Given** an invalid or expired reset token, **when** the user opens the link, **then** they see an error and an option to request a new reset.

---

## Summary

The user story correctly captures user value but is **not implementation- or test-ready**. Priority gaps are acceptance criteria, security rules (enumeration, token lifecycle, rate limits), account eligibility, and post-reset session behavior. Resolving the questions above and adopting draft acceptance criteria will make this story suitable for development and test automation.
