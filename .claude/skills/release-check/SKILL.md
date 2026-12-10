
---
name: release-check
description: Assess ModuKitchen release readiness, application quality, security, infrastructure requirements and deployment blockers without deploying or modifying the application.
disable-model-invocation: true
---

# ModuKitchen Release Readiness Check

## Objective

Perform a structured assessment of the application's
readiness for demonstration, staging or production.

Identify release blockers, risks and recommended
actions before deployment.

## Phase 1: Identify the Release Target

Determine the intended release environment:

- Local proof-of-concept demonstration
- Staging environment
- Production environment

Do not assume that these environments have
identical requirements.

Ask for clarification if the release target
has not been specified.

## Phase 2: Repository Assessment

Read CLAUDE.md and relevant project documentation.

Inspect:

- Current Git branch
- Git working tree
- Recent commits
- package.json
- Application configuration
- Dependency definitions
- Database migration files
- Deployment documentation

Identify:

- Uncommitted changes
- Incomplete implementations
- Outdated documentation
- Known technical debt
- Deferred functionality

Do not modify the repository.

## Phase 3: Code Quality Verification

Request approval before executing commands.

Relevant commands include:

- pnpm typecheck
- pnpm lint
- pnpm check
- pnpm build
- pnpm test:unit
- pnpm test:int
- pnpm test:e2e

Inspect package.json for current script definitions.

Select checks appropriate to the release target.

Before executing integration or end-to-end tests,
verify that the isolated test database is configured.

Record:

- Successful checks
- Failed checks
- Skipped checks
- Unverified checks
- Relevant error messages

Never claim that a check passed without
execution evidence.

## Phase 4: Functional Readiness

Review available verification evidence for:

### Public Website

- Homepage
- Dynamic CMS pages
- Header and footer navigation
- Project gallery
- Project filtering
- Project detail pages
- Kitchen design catalogue
- Kitchen design detail pages
- Services page
- Materials page
- Quotation form
- Responsive layouts
- Error and empty states

### Content Management

- Payload Admin authentication
- Collection management
- Global configuration
- Page builder blocks
- Draft and published content
- Media management
- Role-based access control

### Business Functionality

- Customer inquiry submission
- Server-side validation
- Inquiry reference generation
- Inquiry status management
- Status history tracking
- Customer confirmation emails
- Staff notification emails

Distinguish verified functionality from
functionality that has only been implemented.

## Phase 5: Security Assessment

Review:

- Authentication
- Role-based access control
- Public and private content separation
- Field-level access control
- Server-side input validation
- Privileged Local API operations
- Relationship validation
- Sensitive information exposure
- Rate limiting
- Bot protection
- File upload restrictions
- Private media storage
- Dependency security
- Environment variable handling

Verify that production safeguards remain intact.

Production quotation submissions are intentionally
disabled until production security requirements
have been addressed.

Do not remove or bypass this restriction.

Do not access real credentials, private customer
information or production systems.

## Phase 6: Infrastructure Assessment

Evaluate requirements for the intended
deployment environment.

### Application Runtime

- Node.js compatibility
- Package manager compatibility
- Next.js build configuration
- Payload CMS compatibility
- Hosting platform limitations

### Database

- PostgreSQL availability
- Database connection requirements
- Migration strategy
- Connection management
- Backup and recovery strategy
- Initial administrator provisioning

### Media Storage

- Persistent public media storage
- Private attachment storage
- Storage access permissions
- Image optimisation compatibility

Do not assume local filesystem storage is
persistent on serverless hosting platforms.

### Email

- Production email provider
- Sender domain verification
- Notification recipients
- Email delivery failure handling

Mailpit is intended for local development.

### Environment Configuration

Identify required environment variable names
from configuration code and documentation.

Do not read or expose actual secret values.

### Hosting

For Vercel deployments, evaluate:

- Build and runtime requirements
- PostgreSQL connectivity
- Persistent object storage
- Environment variable configuration
- Database migration strategy
- Serverless execution limitations

Do not create hosting resources or deploy.

## Phase 7: Production Readiness

Evaluate whether the following requirements
have been addressed:

- Production-grade rate limiting
- Bot protection
- Production email delivery
- Persistent media storage
- Secure private file storage
- Database migrations
- Administrator provisioning
- Privacy and data retention requirements
- Backup and recovery procedures
- Error monitoring
- Automated regression testing
- Deployment rollback strategy

Identify which requirements are mandatory
for the specified release target.

Do not treat every deferred enhancement
as a blocker for a local demonstration.

## Phase 8: Risk Classification

Classify findings as:

### Critical

Security vulnerabilities, data loss risks or
failures that make the intended release unsafe.

### High

Significant functionality, infrastructure or
reliability issues that should be resolved
before the intended release.

### Medium

Important improvements that may be deferred
with documented limitations.

### Low

Minor improvements, documentation issues
or maintainability recommendations.

For each finding, provide:

- Severity
- Affected functionality
- File path when available
- Supporting evidence
- Potential impact
- Recommended resolution
- Whether it blocks the intended release

## Phase 9: Release Readiness Report

Provide the following sections:

1. Executive summary
2. Target release environment
3. Repository status
4. Code quality verification
5. Functional readiness
6. Security assessment
7. Infrastructure assessment
8. Release blockers
9. Deferred enhancements
10. Recommended next steps
11. Final readiness assessment

Use one of the following conclusions:

- READY
- READY WITH LIMITATIONS
- NOT READY

Explain the evidence supporting the conclusion.

Do not approve a release solely because
type checking, linting or the build passes.

## Restrictions

- Do not modify application files.
- Do not install or remove dependencies.
- Do not modify environment configuration.
- Do not access production credentials.
- Do not access private customer information.
- Do not perform database mutations.
- Do not apply database migrations.
- Do not remove production safeguards.
- Do not create Git commits.
- Do not push changes.
- Do not deploy the application.
- Do not claim successful verification without evidence.

The final release decision remains the
responsibility of the developer.
