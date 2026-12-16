
---
name: development-workflow
description: >
  Coordinate feature development in ModuKitchen from
  requirements analysis to implementation, validation
  and release readiness.
disable-model-invocation: true
---

# ModuKitchen Development Workflow

## Objective

Deliver secure, maintainable and validated features
using the project's existing architecture, coding
standards and reusable Claude Skills.

## Requirements

$ARGUMENTS

If requirements are missing or unclear, ask the
developer for clarification before proceeding.

## Project Context

Read CLAUDE.md before starting.

Respect all project instructions, permission settings,
security restrictions and approval requirements.

## Phase 1: Project Review

Read and follow the relevant instructions in:

.claude/skills/project-review/SKILL.md

Tasks:

- Review the current Git working tree.
- Inspect relevant source files.
- Understand the existing architecture.
- Identify reusable components and utilities.
- Identify dependencies and potential risks.
- Preserve unrelated developer changes.

Do not modify files during this phase.

## Phase 2: Feature Planning

Read and follow the relevant instructions in:

.claude/skills/feature-development/SKILL.md

Prepare an implementation plan containing:

1. Requirements summary.
2. Current implementation.
3. Proposed solution.
4. Files to create or modify.
5. Database schema implications.
6. Security and access control considerations.
7. Testing strategy.
8. Acceptance criteria.

### Approval Checkpoint

STOP after presenting the implementation plan.

Wait for explicit developer approval before
modifying any files.

## Phase 3: Implementation

Proceed only after receiving developer approval
and when the current permission mode allows edits.

- Implement only the approved requirements.
- Follow existing project conventions.
- Reuse existing components and utilities.
- Maintain TypeScript type safety.
- Preserve existing functionality.
- Avoid unnecessary dependencies.
- Do not modify unrelated files.

### Payload CMS Changes

If the feature requires collection, global,
field or block changes, read:

.claude/skills/payload-collection/SKILL.md

Review:

- Field definitions.
- Relationships.
- Validation.
- Access control.
- Generated TypeScript types.
- Database schema changes.
- Migration requirements.

Obtain separate approval before schema changes,
migration operations or dependency installation.

Never run migrations against production.

## Phase 4: Validation

Verify that the environment is local and safe
before executing validation commands.

Run applicable approved commands:

- pnpm typecheck
- pnpm lint
- Relevant local tests
- pnpm build

If Payload schema changes were approved,
consider whether generated types or the admin
import map need updating.

Do not run tests against production databases.

If validation fails:

- Identify the root cause.
- Fix issues within the approved scope.
- Request approval for additional changes.
- Repeat the relevant validation.
- Report unresolved failures.

Never bypass validation to achieve a passing result.

## Phase 5: Release Review

Read and follow the relevant instructions in:

.claude/skills/release-check/SKILL.md

Review:

- Git diff.
- Changed files.
- Acceptance criteria.
- Security implications.
- Access control.
- Regression risks.
- Database migration requirements.
- Environment variable requirements.
- Validation results.
- Deployment readiness.

Do not commit, push or deploy.

## Phase 6: Final Report

Provide the following structured report:

### Summary

Describe the completed implementation.

### Changed Files

List created and modified files with explanations.

### Validation Results

Report each check as:

- PASSED
- FAILED
- NOT RUN

Include reasons for failed or skipped checks.

### Database Changes

Describe schema changes and required migrations.

### Outstanding Issues

Identify unresolved issues and limitations.

### Release Readiness

Choose one:

- READY FOR REVIEW
- READY FOR RELEASE
- BLOCKED

Do not report READY FOR RELEASE if required
validation has failed or remains incomplete.

### Recommended Commit Message

Provide a conventional commit message.

## Security and Restrictions

- Never expose credentials or secrets.
- Never access restricted files.
- Never modify production data.
- Never execute destructive commands.
- Never bypass permission restrictions.
- Never commit or push automatically.
- Never deploy automatically.
- Never overwrite unrelated developer changes.
- Stop whenever additional approval is required.
- Follow all instructions defined in CLAUDE.md.
