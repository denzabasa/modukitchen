
---
name: feature-development
description: Plan, implement and verify new application features using the ModuKitchen architecture, coding standards and human approval workflow.
disable-model-invocation: true
---

# ModuKitchen Feature Development

## Objective

Develop maintainable, secure and reusable application
features that follow the existing architecture and
business requirements.

## Phase 1: Requirements Analysis

Understand the requested feature before proposing
any implementation.

Identify:

- Business objective
- Functional requirements
- Acceptance criteria
- Affected user roles
- Security requirements
- Dependencies
- Expected user experience
- Out-of-scope functionality

Ask clarifying questions when essential requirements
are missing.

Do not introduce additional functionality without
developer approval.

## Phase 2: Repository Investigation

Read CLAUDE.md and relevant project documentation.

Inspect the existing implementation, including:

- Payload collections
- Global configurations
- CMS blocks
- React components
- Next.js routes
- Server-side queries
- Business services
- Lifecycle hooks
- Access control
- Validation schemas
- Existing tests

Identify reusable components, utilities and services.

Consult the built-in Payload CMS skill when working
with Payload-specific functionality.

Do not assume that a planned feature already exists.

## Phase 3: Implementation Planning

Prepare an implementation plan containing:

- Requirement summary
- Proposed technical solution
- Architecture considerations
- Files to create
- Files to modify
- Existing functionality to reuse
- Database schema implications
- Security considerations
- Testing strategy
- Risks and limitations

Prefer the simplest maintainable solution.

Explain significant architectural decisions and
alternative approaches when relevant.

Stop and wait for explicit developer approval
before modifying any files.

## Phase 4: Implementation

After receiving developer approval:

- Follow the approved implementation plan.
- Follow the project's coding standards.
- Reuse existing components and services.
- Use generated Payload TypeScript types.
- Avoid unsafe type assertions.
- Preserve existing access control.
- Validate untrusted input on the server.
- Maintain responsive and accessible interfaces.
- Handle loading, empty and error states.
- Avoid unrelated refactoring.
- Avoid unnecessary dependencies.

If implementation requires a significant deviation
from the approved plan, explain the reason and
request approval before proceeding.

Obtain separate approval before:

- Installing or removing dependencies.
- Applying database schema changes.
- Running database migrations.
- Modifying environment configuration.
- Performing destructive operations.

Never manually edit generated Payload types.

## Phase 5: Verification

Request approval to execute relevant checks.

Available commands include:

- pnpm check
- pnpm test:unit
- pnpm test:int
- pnpm test:e2e
- pnpm build

Inspect package.json for current script definitions.

Select verification commands appropriate to the
scope of the feature.

Before executing integration or end-to-end tests,
verify that the isolated test database is configured.

Check for:

- TypeScript errors
- ESLint errors
- Functional correctness
- Access control regressions
- Validation errors
- Responsive layout issues
- Accessibility issues
- Unexpected side effects

Review the Git diff for unrelated changes.

Do not disable security controls or weaken
validation to make checks pass.

Report actual verification results.

## Phase 6: Documentation

Update relevant documentation when approved.

Consider:

- Project documentation
- Architecture documentation
- Training documentation
- API documentation
- Development workflow documentation

Document significant architectural decisions
and known limitations.

## Phase 7: Delivery Report

Provide a final implementation report containing:

1. Feature summary
2. Implementation details
3. Files created
4. Files modified
5. Architectural decisions
6. Verification results
7. Manual testing instructions
8. Known limitations
9. Recommended next steps
10. Suggested Git commit message

Clearly distinguish completed work from
unverified or deferred functionality.

## Restrictions

- Do not implement without developer approval.
- Do not expand the approved feature scope.
- Do not expose credentials or secrets.
- Do not access private customer information.
- Do not modify production systems.
- Do not remove existing production safeguards.
- Do not perform destructive database operations.
- Do not commit or push automatically.
- Do not deploy automatically.
- Do not claim successful verification without evidence.

The developer remains responsible for reviewing
and approving all significant changes.
