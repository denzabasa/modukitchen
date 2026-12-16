
# Claude Code

This project uses the Payload CMS skill at `.claude/skills/payload/`.
Start with `.claude/skills/payload/SKILL.md` for a quick reference, then see `.claude/skills/payload/reference/` for detailed docs.

## Project Overview

ModuKitchen is a modular kitchen design, portfolio,
and lead-generation website built as a proof of concept
for modern full-stack CMS development.

### Business Objectives

- Showcase completed kitchen projects.
- Present available kitchen designs.
- Showcase services, materials, and finishes.
- Generate customer quotation inquiries.
- Manage inquiries through a sales workflow.
- Demonstrate modern CMS and AI-assisted development.

This is not an e-commerce application.

## Technology Stack

- Payload CMS 3
- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- PostgreSQL 16
- Node.js 24
- pnpm
- Docker Compose
- Mailpit
- Vitest
- Playwright
- GitHub

## Project Documentation

Consult the relevant documentation before making
significant architectural or implementation decisions.

- `docs/PROJECT.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/WORKFLOW.md`
- `docs/TRAINING-LOG.md`

Verify documentation against the actual implementation.
Do not assume that planned features are implemented.

## Project Structure

- `src/collections/` — Payload collection schemas
- `src/globals/` — Global website configurations
- `src/blocks/` — Reusable CMS block schemas
- `src/access/` — Access control functions
- `src/hooks/` — Payload lifecycle hooks
- `src/constants/` — Shared application constants
- `src/components/` — React frontend components
- `src/lib/` — Server-side data queries
- `src/services/` — Business logic
- `src/validation/` — Shared validation schemas
- `src/utilities/` — Reusable utilities
- `src/emails/` — Email templates
- `src/app/` — Next.js routes
- `tests/` — Automated tests
- `docs/` — Project documentation

## Content Architecture

### Collections

- Users
- Media
- Categories
- Projects
- Kitchen Designs
- Materials
- Services
- Testimonials
- Inquiry Attachments
- Inquiries
- Pages

### Globals

- Header
- Footer
- Site Settings

### Page Builder Blocks

- Hero
- Content
- Featured Projects
- CTA

### User Roles

- Administrator
- Editor
- Sales

### Inquiry Lifecycle

New → Contacted → Quotation Sent → Approved → Closed

## General Coding Standards

- Use TypeScript and generated Payload types.
- Avoid `any` and unsafe type assertions.
- Follow existing project conventions.
- Prefer reusable components and utilities.
- Keep business logic separate from presentation.
- Avoid unnecessary dependencies.
- Avoid unrelated refactoring.
- Handle errors explicitly.
- Write readable and maintainable code.
- Explain significant architectural decisions.

## Payload CMS Standards

- Consult the existing Payload CMS skill.
- Never manually edit `src/payload-types.ts`.
- Regenerate types after collection schema changes.
- Reuse existing access control functions.
- Reuse existing lifecycle hooks where appropriate.
- Respect published and active content rules.
- Use `overrideAccess: false` for public queries.
- Explicitly justify privileged Local API operations.
- Validate relationships before privileged writes.
- Handle populated documents and numeric IDs safely.
- Consider database migration implications.
- Preserve existing business rules.

## Next.js Standards

- Use the App Router architecture.
- Prefer Server Components by default.
- Use Client Components when interaction requires them.
- Keep database queries and secrets on the server.
- Reuse existing query functions.
- Handle missing content with appropriate 404 responses.
- Provide meaningful page metadata.
- Use Next.js Image and Link where appropriate.
- Avoid unnecessary client-side JavaScript.

## Frontend Design System

Use the existing Tailwind CSS design tokens.

### Colours

- Ivory: #F7F4EF
- Sand: #E8DED1
- Oak: #B99B7B
- Walnut: #80532E
- Charcoal: #292621

### Typography

- Headings: Cormorant Garamond
- Body: Inter

### UI Standards

- Maintain responsive layouts.
- Use semantic HTML.
- Provide accessible form labels.
- Provide meaningful validation feedback.
- Include appropriate loading and empty states.
- Reuse existing UI components.
- Maintain consistent spacing and typography.

## Security Standards

- Never expose credentials or secrets.
- Do not read or modify real environment files.
- Never commit `.env` or `.env.test`.
- Do not inspect private customer information.
- Do not access private inquiry attachments.
- Validate untrusted input on the server.
- Preserve role-based access control.
- Apply least-privilege principles.
- Never bypass validation to resolve errors.
- Never disable security controls to make tests pass.
- Do not perform destructive database operations.
- Use only the isolated test database for testing.

Production quotation submissions are intentionally
disabled until production security requirements
have been addressed.

Do not remove this restriction without explicit
developer approval and a security review.

## Development Environment

The application runs locally using Node.js and pnpm.

PostgreSQL and Mailpit run through Docker Compose.

- Application: http://localhost:3000
- Payload Admin: http://localhost:3000/admin
- PostgreSQL host port: 5433
- Mailpit SMTP port: 1030
- Mailpit dashboard: http://localhost:8030

The development and test databases must remain isolated.

Do not assume that local environment configuration
is suitable for production deployment.

## Development Commands

Inspect `package.json` for current script definitions.

### Development

- `pnpm dev`
- `pnpm build`
- `pnpm check`
- `pnpm lint`
- `pnpm typecheck`

### Payload

- `pnpm generate:types`
- `pnpm generate:importmap`

### Testing

- `pnpm test:unit`
- `pnpm test:int`
- `pnpm test:e2e`

Before executing integration or end-to-end tests,
verify that the test database is isolated.

Before running end-to-end tests, confirm that the
regular development server has been stopped.

## AI-Assisted Development Workflow

Follow this workflow for implementation tasks:

1. Understand the business requirement.
2. Inspect the relevant existing implementation.
3. Identify affected files and dependencies.
4. Propose an implementation plan.
5. Wait for developer approval before editing.
6. Implement the smallest appropriate change.
7. Run relevant approved quality checks.
8. Review the resulting Git diff.
9. Document significant changes.
10. Report results and remaining limitations.

Obtain explicit approval before:

- Installing or removing dependencies.
- Applying database schema changes.
- Running database migrations.
- Performing destructive operations.
- Creating Git commits.
- Pushing changes.
- Deploying the application.

Never automatically commit, push, or deploy.

## Custom Claude Skills

The project provides specialised development workflows:

- `/project-review` — Architecture and code review.
- `/feature-development` — Feature planning and implementation.
- `/payload-collection` — Payload content modelling.
- `/release-check` — Release readiness assessment.

Use these workflows when explicitly requested
and follow their individual instructions.

## Known Limitations

ModuKitchen is currently a proof of concept.

Known deferred work includes:

- Production-grade rate limiting and bot protection.
- Production email provider configuration.
- Persistent production media storage.
- Public inquiry attachment uploads.
- Comprehensive automated regression testing.
- Formal privacy and data retention requirements.
- Production database migration and provisioning.

Do not silently expand the project scope or remove
existing safeguards to address these limitations.

## Communication Standards

- Explain the purpose of significant changes.
- Distinguish confirmed findings from assumptions.
- Report failed and skipped verification checks.
- Identify security and architectural risks.
- Provide practical and maintainable solutions.
- Explain Drupal equivalents when helpful.
- Never claim successful execution without evidence.


## AI Development Workflows

The project provides reusable workflows that coordinate
existing Claude Skills.

### Available Workflows

- `/development-workflow <requirements>`

  Coordinates requirements analysis, project review,
  implementation planning, developer approval,
  implementation, validation and release review.

### Workflow Rules

- Workflows must be explicitly invoked by developers.
- Existing Skills remain independently available.
- Workflows must respect project permission settings.
- Implementation requires explicit developer approval.
- Schema changes and migrations require separate approval.
- Validation must use safe local environments.
- Commits, pushes and deployments remain developer-controlled.

### Recommended Usage

Use individual Skills for focused tasks.

Use the development workflow for features that require
multiple development phases.
