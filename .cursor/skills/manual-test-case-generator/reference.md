# TestRail CSV Reference

## Required columns (this project)

| CSV column | TestRail import field | Notes |
|------------|----------------------|--------|
| Section Hierarchy | Sections Hierarchy | Path with ` > ` between levels, e.g. `Checkout > Payment` |
| Title | Title | Required; unique per case in the file |
| Preconditions | Preconditions | Custom/system field on Text and Steps templates |
| Steps | Steps | Numbered list in one cell (Text template) |
| Expected Result | Expected Result | Final expected outcome |
| Priority | Priority | `Low`, `Medium`, `High`, `Critical` |
| Type | Type | TestRail default type values |

## Section hierarchy from Markdown

| Markdown | Section Hierarchy example |
|----------|---------------------------|
| `# Authentication` | `Authentication` |
| `# Authentication` + `## Registration` | `Authentication > Registration` |
| `# Shop` + `## Cart` + `### Coupons` | `Shop > Cart > Coupons` |

Rules:

- Strip heading markers and trim whitespace
- Do not include the document title if it duplicates the only `#` heading
- For flat docs (no headings), use the feature name from the filename or first `#` heading

## Priority heuristics

| Priority | When to use |
|----------|-------------|
| Critical | Core revenue/auth/safety; data loss; security; blocking release |
| High | Primary user flows; acceptance criteria explicitly marked must-have |
| Medium | Secondary flows; validations; alternate paths |
| Low | Cosmetic, nice-to-have, rare edge cases |

## Type heuristics

| Type | When to use |
|------|-------------|
| Smoke | Critical happy path, minimal path to verify build health |
| Functional | Default — behavior verification |
| Regression | Re-test of previously fixed or stable behavior |
| Acceptance | Directly traces to a stated acceptance criterion |
| Security | AuthZ, injection, session, PII handling |
| Usability | UX, copy, layout (when requirements specify it) |
| Performance | Latency, load (only if requirements mention it) |
| Compatibility | Browser/device/OS matrix items |
| Other | Does not fit above |

## Single-row vs multi-row (Steps template)

**Default for this skill: single-row (Test Case (Text))**

- Steps column contains `1. …\n2. …\n3. …`
- Expected Result is one consolidated outcome
- Simplest mapping from requirements; works with all seven required columns on one row

**Alternative: multi-row (Test Case (Steps))**

Use only when the user explicitly asks for separated steps with per-step expected results:

- Row layout: **Test cases use multiple rows**
- New case detected by: **Title** column
- First row: all columns + first step/expected pair
- Follow-up rows: only **Steps** and **Expected Result** populated (other columns empty)
- Import template: **Test Case (Steps)**

## CSV escaping checklist

- Fields with commas, quotes, or line breaks must be quoted
- `"` inside a field becomes `""`
- No trailing comma on rows
- Consistent line endings (`\n` or `\r\n`; prefer `\n`)

## TestRail default priority / type values

Priorities: `Low`, `Medium`, `High`, `Critical`

Common types: `Acceptance`, `Accessibility`, `Automated`, `Compatibility`, `Destructive`, `Functional`, `Other`, `Performance`, `Regression`, `Security`, `Smoke`, `Usability`

Map CSV values exactly; use Value Mapping in the import wizard if your TestRail instance uses customized labels.
