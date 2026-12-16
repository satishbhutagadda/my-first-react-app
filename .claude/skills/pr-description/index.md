# PR Description Skill

When writing a pull request description, follow this structure and guidance:

## When to Use This Skill

This skill is triggered when:
- Creating a new pull request
- Writing or updating a PR description
- User asks to summarize changes for a pull request
- User asks to generate or improve a PR description

## PR Description Structure

Write pull request descriptions with the following sections:

### 1. Summary (Required)
- 1-3 sentences explaining what this PR does and why
- Answer: "What problem does this solve?" or "What feature does this add?"
- Focus on the "why" and business impact, not technical details

### 2. Changes (Required)
- Bullet-point list of what was changed
- Include files modified, features added, bugs fixed
- Keep each point concise and clear

### 3. Testing (Required)
- How was this tested?
- Include manual testing steps if applicable
- List automated tests added or modified
- Include test coverage changes if relevant

### 4. Type (Recommended)
- Label the PR type: feature, bugfix, refactor, chore, docs, etc.
- Can be done via a badge like `[feature]` or `[bugfix]` at the start

### 5. Related Issues (Recommended)
- Link to related issues using `Closes #123` or `Related to #456`
- Reference Linear tickets if applicable

### 6. Breaking Changes (If Applicable)
- Clearly note any breaking changes
- Explain migration path if needed

### 7. Notes for Reviewers (Optional)
- Highlight areas that need careful review
- Note any unusual implementation decisions
- Point out dependencies on other PRs

## Writing Guidelines

- **Be specific**: Avoid vague language like "fixed stuff" or "improved things"
- **Link context**: Reference issues, tickets, or requirements
- **Keep it concise**: Long descriptions should be summarized; detailed info goes in commits
- **Use markdown**: Format with bullets, code blocks, and headers for readability
- **Consider your audience**: Reviewers should understand the change without reading code

## Example Template

```
## Summary
Brief description of what this PR does and why it matters.

## Changes
- Added new component for user profile
- Updated API endpoint to return user preferences
- Fixed styling bug in header navigation

## Testing
- [x] Manual testing in development
- [x] Added unit tests for new component (3 new tests)
- [x] Verified responsive design on mobile

## Type
[feature]

## Related Issues
Closes #123
Related to #456
```

## For This Project (my-first-react-app)

When writing PR descriptions for this React 19 + TypeScript project:
- Mention any component changes (new components, modified components)
- Note test coverage for new features
- Highlight TypeScript type changes if significant
- Reference the CLAUDE.md for testing patterns (React Testing Library user-centric)
