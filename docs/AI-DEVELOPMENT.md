
# AI-Assisted Development

## Overview

ModuKitchen uses a structured AI-assisted development
workflow designed for Claude Code.

The objective is to improve developer productivity
while maintaining code quality, security,
maintainability and human oversight.

## Configuration

| File | Purpose |
|---|---|
| CLAUDE.md | Persistent project context |
| .claude/settings.json | Shared permission configuration |
| .claude/settings.local.json | Personal configuration |
| .claude/skills/payload/ | Built-in Payload CMS reference |
| .claude/skills/project-review/ | Technical reviews |
| .claude/skills/feature-development/ | Feature development |
| .claude/skills/payload-collection/ | CMS content modelling |
| .claude/skills/release-check/ | Release readiness |

## Getting Started

1. Clone the ModuKitchen repository.
2. Install Claude Code.
3. Authenticate using an eligible Claude account.
4. Navigate to the project root.
5. Launch Claude Code.
6. Review the project instructions and permissions.
7. Execute the appropriate Skill.

Follow organisational security and AI usage policies.

## Available Skills

### Project Review

Command: /project-review

Performs a structured technical review of application
architecture, code quality, security and performance.

### Feature Development

Command: /feature-development

Investigates requirements, proposes implementation
plans and implements approved features.

### Payload Collection

Command: /payload-collection

Designs and implements Payload CMS collections,
relationships, validation, hooks and access control.

### Release Check

Command: /release-check

Evaluates application readiness for local
demonstrations, staging or production deployment.

## Development Workflow

1. Define business requirements.
2. Investigate the existing implementation.
3. Select an appropriate Skill.
4. Review the proposed implementation plan.
5. Approve the implementation.
6. Review AI-assisted code changes.
7. Execute relevant quality checks.
8. Review the Git diff.
9. Update relevant documentation.
10. Commit and deploy approved changes manually.

## Security Guidelines

- Never expose application secrets.
- Never provide private customer information.
- Review AI-generated code before accepting changes.
- Preserve existing application security controls.
- Do not bypass permission restrictions.
- Use isolated databases for automated tests.
- Require human approval for consequential operations.
- Follow company security and AI usage policies.

Permission rules and project instructions are
additional safeguards, not a complete security sandbox.

## Current Status

Project instructions, custom Skills and shared
permission configuration have been prepared.

Live Claude Code execution and permission enforcement
verification are pending.

## Future Improvements

- Specialised Drupal development Skills.
- Model Context Protocol integrations.
- Automated code review workflows.
- Specialised subagents.
- Development lifecycle hooks.
- CI/CD integrations.
