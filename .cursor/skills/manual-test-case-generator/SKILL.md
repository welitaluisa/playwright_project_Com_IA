---
name: manual-test-case-generator
description: >-
  Converts Markdown (.md) software requirements into TestRail-compliant manual
  test cases exported as CSV. Use when the user asks to generate test cases from
  requirements, create TestRail CSV import files, convert user stories or
  acceptance criteria to test cases, or mentions manual-test-case-generator.
---

# Manual Test Case Generator

Convert any Markdown requirements file into TestRail-importable CSV test cases.

## When to use

- User provides or points to a `.md` requirements, user story, or acceptance-criteria file
- User asks for TestRail test cases, manual test cases, or CSV for TestRail import
- User invokes `manual-test-case-generator` explicitly

## Output location

**Do not paste the full CSV in chat.** Save files to the project folder:

```
Documentation/testrail-cases/
```

Naming: `{feature-name}_test_cases.csv` (feature name in kebab-case, derived from the source file or main heading).

**Always create a new file** when the target name already exists — append `-v2`, `-v3`, etc.

Create `Documentation/testrail-cases/` if it does not exist.

## Workflow

Copy and track progress:

```
Task Progress:
- [ ] Step 1: Read and parse the source Markdown
- [ ] Step 2: Derive section hierarchy and test cases
- [ ] Step 3: Write TestRail CSV
- [ ] Step 4: Validate CSV
- [ ] Step 5: Summarize for user (path, case count, import notes)
```

### Step 1: Read and parse the source Markdown

1. Read the full `.md` file the user specified (or ask for a path if missing).
2. Identify document structure:
   - `#` headings → top-level **Section Hierarchy** segment
   - `##` → second level, `###` → third level, etc.
   - Join levels with ` > ` (space-angle-space), e.g. `Auth > Registration`
3. Extract testable items from:
   - Explicit acceptance criteria (bullets, numbered lists, tables)
   - User story statements (“As a… I want… So that…”)
   - Functional requirements, business rules, edge cases mentioned in the doc
   - **Suggested test cases** sections (e.g. from requirements-review output)
4. Map each source file path segment or main `#` title to a short feature slug for the output filename.

### Step 2: Derive test cases

For each testable requirement, produce **one test case** unless the requirement clearly describes multiple independent flows (then split).

| Field | Rules |
|-------|--------|
| **Section Hierarchy** | Full path from heading ancestry at the requirement’s location. Use ` > ` between levels. Minimum one segment (feature name). |
| **Title** | Concise, action-oriented, unique. Prefix with verb: “Verify…”, “Validate…”, “Confirm…”. Max ~120 chars. |
| **Preconditions** | System/user state before steps. Use “None” only when truly none. Combine shared preconditions for related cases in the same section when sensible. |
| **Steps** | Numbered list in a **single cell**: `1. …\n2. …\n3. …` (newline-separated). One clear action per step. |
| **Expected Result** | Observable outcome after all steps (or final state). Be specific and testable — no vague “works correctly”. |
| **Priority** | One of: `Low`, `Medium`, `High`, `Critical`. See [reference.md](reference.md). |
| **Type** | One of: `Functional`, `Smoke`, `Regression`, `Acceptance`, `Security`, `Usability`, `Performance`, `Compatibility`, `Other`. Default `Functional`. |

**Coverage expectations**

- Happy path for each major requirement
- Negative / validation cases where inputs or rules are specified
- Boundary and edge cases called out or implied in the doc
- Accessibility or security only when the requirements mention them

**Do not invent** out-of-scope behavior not supported by the source document. If a requirement is ambiguous, still write the case but note the assumption briefly in Preconditions.

### Step 3: Write TestRail CSV

Use the **single-row-per-test-case** layout (TestRail template: **Test Case (Text)**). This is the most portable format for requirement-derived manual cases with numbered steps in one column.

**Header row (exact column order):**

```csv
Section Hierarchy,Title,Preconditions,Steps,Expected Result,Priority,Type
```

**Formatting rules**

- UTF-8 encoding
- Comma delimiter
- Include header row
- Wrap fields in double quotes when they contain commas, quotes, or newlines
- Escape internal double quotes by doubling them (`"` → `""`)
- Steps: use real newlines inside the quoted cell, or `\n` only if your write path preserves them as newlines in the file
- One data row per test case
- Leave no completely empty Title rows

Example row shape:

```csv
"Auth > Registration","Verify successful registration with valid email","User is on the registration page and not logged in","1. Enter a valid email address
2. Enter a password meeting policy
3. Click Register","User account is created and confirmation is shown","High","Smoke"
```

### Step 4: Validate CSV

After saving, run:

```bash
node scripts/validate_testrail_csv.js Documentation/testrail-cases/{feature-name}_test_cases.csv
```

If validation fails, fix the CSV and re-run until it passes.

### Step 5: Respond to the user

Reply with a short summary only:

- Output file path
- Number of test cases generated
- Section hierarchy overview (top-level sections)
- TestRail import reminder: Template = **Test Case (Text)**, map columns by name, **Sections Hierarchy** → Section Hierarchy column

## TestRail import (user handoff)

When sharing results, include:

1. **Import to**: target project/suite in TestRail
2. **Template**: Test Case (Text)
3. **Row layout**: Single row per test case
4. **Column mapping**: map CSV headers to the same-named TestRail fields; **Section Hierarchy** → **Sections Hierarchy**
5. **Encoding**: UTF-8; **Delimiter**: comma; **Header row**: yes

For step-level results per row, see [reference.md](reference.md) (multi-row **Test Case (Steps)** alternative).

## Additional resources

- Column details, priority/type heuristics, multi-row alternative: [reference.md](reference.md)
- Full input → output example: [examples.md](examples.md)
