# Examples

## Input: Markdown requirements (excerpt)

```markdown
# Authentication

## Registration

**User Story:** As a visitor, I want to register with email and password so that I can access my account.

**Acceptance Criteria:**
- Valid email and password (min 8 chars) creates an account
- Duplicate email shows error: "Email already registered"
- Invalid email format shows inline validation

**Preconditions:** Registration page is reachable; user is logged out.
```

## Output: CSV (excerpt)

```csv
Section Hierarchy,Title,Preconditions,Steps,Expected Result,Priority,Type
"Authentication > Registration","Verify successful registration with valid credentials","User is logged out and on the registration page","1. Enter a unique valid email address
2. Enter a password of at least 8 characters
3. Click Register","Account is created and user sees a success confirmation or is logged in","High","Smoke"
"Authentication > Registration","Verify error when registering with duplicate email","A user account already exists for test@example.com; user is logged out","1. Open the registration page
2. Enter test@example.com
3. Enter a valid password
4. Click Register","Error message ""Email already registered"" is displayed and account is not created","High","Functional"
"Authentication > Registration","Verify inline validation for invalid email format","User is on the registration page","1. Enter not-an-email in the email field
2. Tab out or click Register","Inline validation indicates invalid email format; registration does not proceed","Medium","Functional"
```

## Filename

Source: `Documentation/requirements/user-authentication.md`  
Output: `Documentation/testrail-cases/user-authentication_test_cases.csv`

## From requirements-review output

When the source `.md` contains a **Suggested test cases** table (e.g. TC-01, TC-02):

- Convert each row to one CSV test case
- Use the table’s steps/expected columns as the basis for **Steps** and **Expected Result**
- Place cases under the section hierarchy matching the review’s feature heading
