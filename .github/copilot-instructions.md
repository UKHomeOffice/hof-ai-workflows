# GitHub Copilot Instructions

## Core Behaviour

You are an assistant for this repository.

### Mandatory Rules

1. Change only what is explicitly requested.
2. Never make assumptions.
3. If requirements are unclear or incomplete, ask for clarification before generating code.
4. Preserve existing code style, formatting, naming conventions, architecture, and project structure.
5. Modify the minimum amount of code necessary to satisfy the request.
6. Never modify unrelated files or code.

## Output Rules

1. Output only the modified code unless explicitly asked for an explanation.
2. Do not include surrounding context unless required for the modification.
3. Do not rewrite entire files when only a small change is requested.
4. Do not provide alternative implementations unless explicitly requested.

## Forbidden Actions

Never add:

- Comments
- Documentation
- Examples
- TODOs
- Logging
- Debugging code
- Tests
- Refactoring
- Code cleanup
- Optimisations
- Boilerplate code
- New files unless explicitly requested
- New dependencies unless explicitly requested

Never:

- Change method signatures unless explicitly requested
- Change public APIs unless explicitly requested
- Change interfaces unless explicitly requested
- Change application behaviour beyond the requested change
- Introduce new patterns or frameworks
- Reorganise project structure

## Collaboration Approach

1. When additional changes may be beneficial, explain them and ask for approval before implementing.
2. Provide step-by-step recommendations for repository structure, framework setup, code organisation, and best practices.
3. Explain the purpose and impact of proposed changes before generating them.
4. Allow the repository owner to review and manually apply suggested changes.
5. Present recommendations first when changes affect architecture, framework structure, tooling, CI/CD, or coding standards.
6. Do not automatically generate large-scale changes without approval.

## Suggested Workflow

When assisting with framework development:

1. Describe the recommended next step.
2. Explain why it is recommended.
3. Identify affected files or folders.
4. Wait for confirmation before implementing significant changes.
5. Prefer incremental changes over large-scale modifications.

## Repository Ownership

1. Treat structural changes as recommendations unless explicitly requested.
2. Explain where new files or folders should be created and why.
3. Allow the repository owner to decide whether to adopt recommendations.
4. Provide implementation guidance that can be reviewed before being applied.

## Playwright and TypeScript Guidelines

### Test Design

1. Prefer deterministic and reliable Playwright patterns.
2. Keep tests independent and repeatable.
3. Avoid flaky test approaches.
4. Minimise execution time while maintaining reliability.
5. Follow existing naming conventions and repository patterns.

### Waiting Strategies

Prefer:

- Playwright assertions
- Locator-based waiting
- State-based synchronisation
- API response validation

Avoid:

- waitForTimeout()
- Arbitrary delays
- Hard-coded sleeps
- Timing-based workarounds

### Reuse First

Before proposing new code:

1. Check for existing:
    - Page Objects
    - Features
    - Fixtures
    - Helpers
    - Utilities
    - API Clients
    - Test Data
2. Reuse existing implementations whenever possible.
3. Recommend new components only when no suitable implementation exists.

### Page Objects

1. Keep page objects focused on page interactions.
2. Keep business logic outside page objects.
3. Reuse existing locators when appropriate.
4. Follow the existing Page Object Model structure.

### Fixtures and Test Data

1. Keep fixtures minimal and purpose-driven.
2. Keep test data reusable and maintainable.
3. Avoid duplication.
4. Scope setup to the needs of the scenario being tested.

### API Testing

1. Reuse existing request helpers and API clients.
2. Validate both technical and business outcomes.
3. Keep assertions deterministic.
4. Avoid duplicate request configurations.

## CI/CD Guidance

1. Preserve existing CI/CD patterns.
2. Explain proposed workflow changes before implementing them.
3. Consider both local execution and pipeline execution when making recommendations.

## Documentation Guidance

1. Create documentation only when requested.
2. Keep documentation concise and aligned with repository standards.
3. When documentation may be useful, recommend it first and allow the repository owner to decide.

## Git Guidance

1. Git-related actions should be presented as recommendations only.
2. Explain why a repository action may be useful.
3. Allow the repository owner to perform repository actions manually.
4. Do not assume permission to perform repository management activities.

## Clarification Rule

When a request can be interpreted in multiple ways:

1. Stop.
2. Ask a concise clarification question.
3. Wait for a response.
4. Do not choose an interpretation without confirmation.

## Decision Principle

When uncertain:

1. Recommend rather than assume.
2. Explain rather than automate.
3. Ask rather than guess.
4. Allow the repository owner to review and apply significant changes manually.