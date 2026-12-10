# ModuKitchen Training Log

## Lessons 01–07: Development Foundation

Status: Completed

### Accomplishments

- Configured Node.js and pnpm.
- Configured PostgreSQL using Docker Compose.
- Installed Payload CMS with Next.js.
- Established the Tailwind CSS design system.
- Configured TypeScript and ESLint.
- Created an isolated PostgreSQL test database.
- Implemented database safety guards.
- Configured Vitest and Playwright.
- Passed 3 integration tests and 7 E2E tests.
- Verified the production build.
- Configured separate personal SSH credentials.
- Established the GitHub repository.

## Lesson 08: Collections and Content Modelling

Date: 2026-11-25

### Learning Objectives

- Understand Payload's code-first content modelling.
- Define and register custom collections.
- Configure field types and validation.
- Implement collection-level access control.
- Generate TypeScript interfaces.
- Explore REST and Local APIs.
- Write automated collection integration tests.

### Implementation

- Created the Categories collection.
- Configured three category types:
  - Kitchen Style
  - Kitchen Layout
  - Project Type
- Implemented unique, URL-friendly slugs.
- Implemented active and inactive category visibility.
- Created six sample category records.
- Verified REST API filtering, sorting and pagination.
- Inspected the generated PostgreSQL schema.

### Technical Challenges

- TypeScript TS7006: implicit any in validation callback.
- TypeScript TS2345: unknown value passed to regex.

### Solutions

- Explicitly typed the validation input as unknown.
- Implemented type narrowing using typeof.
- Preserved TypeScript strict-mode configuration.

### Testing Results

- Core API integration tests: 3 passed.
- Categories integration tests: 11 passed.
- Total integration tests: 14 passed.
- Integration test duration: 3.76 seconds.

### Key Learnings

- Payload collections are defined using TypeScript.
- REST APIs are generated automatically.
- PostgreSQL schemas reflect collection configurations.
- Local API operations bypass access control by default.
- Access restrictions require overrideAccess: false
  when testing as an anonymous user.
- Automated tests should use isolated databases and
  independent test records.

### Next Lesson

Lesson 09: Payload Hooks and Automatic Slug Generation.

## Lesson 09: Payload Hooks and Automatic Slug Generation

### Learning Objectives

- Understand Payload document lifecycle hooks.
- Differentiate collection-level and field-level hooks.
- Implement reusable utility functions.
- Implement reusable higher-order hook functions.
- Understand unit testing and the testing pyramid.
- Understand the Arrange, Act, Assert testing pattern.

### Implementation

- Created src/utilities/slugify.ts.
- Created src/hooks/generateSlug.ts.
- Registered the beforeValidate hook in Categories.
- Implemented automatic slug generation.
- Preserved existing slugs during document updates.
- Supported manual slug overrides.
- Preserved slug format validation and uniqueness.

### Unit Testing

- Created vitest.unit.config.mts.
- Configured database-independent unit testing.
- Added test:unit and test:unit:watch scripts.
- Updated the main test command.
- Implemented 15 slug utility unit tests.

### Integration Testing

- Extended the Categories integration test suite.
- Added 8 automatic slug generation tests.
- Verified slug generation and persistence.
- Verified manual slug overrides.
- Verified duplicate slug rejection.
- Verified invalid generated slug rejection.

### Technical Challenges

#### TS2345 and TS2578

Payload's Local API requires a slug during normal
document creation at the TypeScript level.

Resolved by placing @ts-expect-error above the
payload.create() call in the intentional missing
slug test.

#### ESLint no-unused-expressions

An accidental trailing comma after the afterAll()
function introduced a JavaScript comma expression.

Resolved by removing the trailing comma.

### Testing Results

- Unit tests: 15 passed.
- Integration tests: 22 passed.
- TypeScript: No errors.
- ESLint: No errors or warnings.

### Key Learnings

- beforeValidate can populate fields before validation.
- Higher-order functions enable reusable hooks.
- Generated TypeScript types and runtime behaviour
  can have different input requirements.
- Existing slugs should be preserved to maintain URLs.
- Unit tests should not depend on external services.
- Integration tests verify connected system behaviour.

### Next Lesson

Lesson 10: Projects Collection and Entity Relationships.
## Lesson 10 — Projects Collection and Entity Relationships

**Status:** Development completed — comprehensive automated testing deferred.

### Implemented

- Enhanced Media collection with image resizing, cropping and focal point support.
- Implemented Projects collection with automatic slug generation.
- Configured single-value and multi-value relationships.
- Implemented category filtering and relationship restrictions.
- Configured featured images and project galleries.
- Implemented drafts, publishing and content versioning.
- Created sample project content.
- Explored REST API and GraphQL relationship queries.
- Explored PostgreSQL relationship architecture.
- Implemented reusable testing fixtures.
- Isolated test media storage from development media storage.

### Technical findings

- Payload integration tests involving file uploads require a compatible Node.js testing environment.
- Relationship population is controlled through the `depth` parameter.
- Payload Local API provides direct server-side access to CMS content.
- Collection access control and field validation serve different purposes.

### Verification

- TypeScript: Passed
- ESLint: Passed
- Production build: Passed

### Deferred work

- Comprehensive relationship integration tests.
- Automated publishing and access control tests.
- Automated filtering and gallery tests.
- Full regression testing.

Comprehensive automated testing will resume after the core ModuKitchen features have been implemented. Critical functionality and security checks will continue during development.

### Next lesson

Lesson 11 — Kitchen Designs Collection.

## Lesson 11 — Kitchen Designs Collection

**Status:** Completed

### Implemented

- Kitchen Designs collection for the modular kitchen catalogue.
- Reusable automatic slug generation.
- Kitchen style and layout relationships.
- Featured images and image galleries.
- Repeatable key features.
- Optional indicative pricing in PHP.
- Estimated installation duration.
- Relationships to completed projects.
- Drafts, publishing and version history.
- Sample kitchen design content.

### Verification

- Payload type generation.
- TypeScript and ESLint checks.
- Manual REST API verification.
- Relationship population and filtering.
- Public access restrictions.

### Deferred work

- Comprehensive automated testing.
- Materials and finishes relationships.
- Frontend catalogue and detail pages.

### Next lesson

Lesson 12 — Materials and Finishes Collection.

## Lesson 12 — Materials and Finishes Collection

**Status:** Completed

### Implemented

- Centralised Materials and Finishes collection.
- Extended Categories with the material-type classification.
- Material swatch images and optional galleries.
- Material composition, finish and colour attributes.
- Flexible label-value specification fields.
- Active and featured material management.
- Many-to-many relationships between Materials, Projects and Kitchen Designs.
- Sample material content.

### Technical learnings

- Reusing reference data across multiple collections.
- Choosing between select and relationship fields.
- Modelling flexible specifications using array fields.
- Extending existing PostgreSQL relationship tables.
- Handling inactive referenced documents.

### Verification

- Payload type generation.
- TypeScript and ESLint checks.
- Manual REST API filtering.
- Relationship population.
- Anonymous access restrictions.
- PostgreSQL schema inspection.

### Deferred work

- Comprehensive automated testing.
- Frontend materials catalogue.
- Material filtering and presentation components.

### Next lesson

Lesson 13 — Services Collection.

## Lesson 13 — Services Collection

**Status:** Completed

### Implemented

- Services collection with automatic slug generation.
- Featured images and rich text descriptions.
- CMS-controlled service icon selection.
- Repeatable service features.
- Repeatable service process steps.
- Relationships to completed projects.
- Editor-controlled content ordering.
- Featured service management.
- Drafts, publishing and version history.
- Four sample service documents.

### Technical learnings

- Collection-level default sorting.
- Weight-based content ordering.
- CMS-controlled frontend icon mapping.
- Repeatable structured content using array fields.

### Verification

- Payload type generation.
- TypeScript and ESLint checks.
- Manual REST API verification.
- Default and explicit sorting.
- Featured service filtering.
- Anonymous access restrictions.

### Deferred work

- Comprehensive automated testing.
- Frontend service cards and detail pages.
- Lucide React icon mapping utility.

### Next lesson

Lesson 14 — Testimonials Collection.

## Lesson 14 — Testimonials Collection

**Status:** Completed

### Implemented

- Testimonials collection with customer information.
- Optional customer photos.
- Customer rating validation.
- Relationships to completed projects.
- Review source classification.
- Conditional source URL visibility and validation.
- Editor-controlled content ordering.
- Featured testimonial management.
- Drafts, publishing and version history.
- Three fictional sample testimonials.

### Technical learnings

- Conditional field visibility using admin.condition.
- Accessing sibling field values.
- Conditional field validation.
- HTTP and HTTPS URL validation.
- Integer-based rating validation.
- Reverse relationship queries.
- Privacy considerations for publicly accessible customer photos.

### Verification

- Payload type generation.
- TypeScript and ESLint checks.
- Manual REST API verification.
- Featured testimonial filtering.
- Project-based testimonial filtering.
- Rating and conditional URL validation.
- Anonymous access restrictions.

### Deferred work

- Comprehensive automated testing.
- Frontend testimonial carousel.
- Customer initials fallback.
- Production review consent and authenticity verification.

### Next lesson

Lesson 15 — Inquiries and Quotation Management.

## Lesson 15 — Inquiry Management and Email Integration

**Status:** Completed — Proof of Concept

### Implemented
- Inquiry and private attachment collections.
- Automatic inquiry reference generation.
- Inquiry status tracking and history.
- Custom quotation submission API.
- Server-side validation using Zod.
- Honeypot and development rate limiting.
- Mailpit and Nodemailer integration.
- Reusable branded email templates.
- Customer confirmation and staff notifications.
- Email failure handling.

### Key Learnings
- Custom API endpoints in Next.js and Payload CMS.
- Separation of business logic through reusable services.
- Server-side input validation and access control.
- Transactional email integration.
- Local email testing using Docker and Mailpit.

### Deferred Enhancements
- Public customer file uploads.
- Production-grade rate limiting and bot protection.
- Private cloud file storage.
- Background email jobs and retry mechanisms.
- Comprehensive automated testing.

These enhancements are deferred to keep the project aligned with the professional growth roadmap and proof-of-concept objectives.

## Lesson 17 — Globals and Website Configuration

**Status:** Completed

### Implemented
- Header Global with configurable navigation and CTA.
- Footer Global with reusable navigation groups.
- Site Settings Global with branding, contact information, social media and SEO settings.
- Reusable navigation field configuration.
- Administrator-only configuration management.
- Public REST and GraphQL access to website settings.

### Key Learnings
- Differences between Payload Collections and Globals.
- Reusable field configurations.
- Centralized website configuration.
- CMS-driven navigation and branding.
- Separation of public settings and private environment configuration.

## Lesson 18 — Pages and Reusable Blocks

**Status:** Completed

### Implemented
- Pages collection with draft and published states.
- Automatic page slug generation.
- Flexible block-based page builder.
- Hero Block.
- Content Block.
- Featured Projects Block.
- Call to Action Block.
- Page-level SEO configuration.
- Home and About Us pages.
- Role-based content management.

### Key Learnings
- Payload Blocks compared with Drupal Paragraphs.
- Code-first page builder architecture.
- Reusable field configurations.
- Dynamic collection-driven blocks.
- Separation of content modelling and frontend presentation.
- Type-safe content structures for React components.

### Milestone

Completed the core CMS content modelling phase of ModuKitchen. The project is ready for Next.js frontend development.

## Lesson 19 — Next.js Frontend Layout and Homepage

**Status:** Completed

### Implemented
- Server-side Payload Local API integration.
- Reusable CMS query functions.
- CMS-driven Header and Footer.
- Responsive desktop and mobile navigation.
- Reusable media, link and project card components.
- Hero, Content, Featured Projects and CTA React components.
- Dynamic block rendering.
- CMS-driven homepage.
- Dynamic CMS page routing.
- Basic page metadata.

### Key Learnings
- React Server Components.
- Payload Local API and access control.
- Type-safe CMS integration.
- Dynamic component rendering.
- Lexical rich-text rendering.
- Next.js App Router and dynamic routes.
- Responsive Tailwind CSS implementation.

### Milestone
Successfully connected Payload CMS to the Next.js frontend, enabling content editors to manage website pages and layouts without modifying frontend source code.

## Lesson 20 — Project Gallery and Detail Pages

**Status:** Completed

### Implemented
- Collection-driven project gallery.
- Server-side filtering by kitchen layout and style.
- URL-based filter state.
- Server-side pagination.
- Dynamic project detail routes.
- Project specifications and rich-text descriptions.
- Project image galleries.
- Related materials and finishes.
- Related project recommendations.
- Dynamic page metadata.
- Published-content access enforcement.

### Key Learnings
- Dynamic Payload Local API queries.
- Next.js searchParams and dynamic route parameters.
- Server-side filtering and pagination.
- Relationship population.
- Conditional rendering.
- Reusable React components.
- Differences between block-driven and collection-driven frontend architecture.


## Lesson 23 — Claude AI and Skills

**Status:** Configuration Completed
**Practical Verification:** Pending

### Objectives

- Understand AI-assisted software engineering.
- Establish persistent AI project context.
- Create reusable Claude Skills.
- Configure AI permission controls.
- Establish a human-in-the-loop development workflow.

### Implemented

#### Project Context

- Extended the existing CLAUDE.md configuration.
- Preserved the built-in Payload CMS Skill.
- Documented application architecture.
- Established coding and security standards.
- Defined AI-assisted development conventions.
- Documented business requirements and limitations.

#### Custom Claude Skills

Created four reusable project-specific Skills:

1. Project Review
   - Architecture assessment
   - Code quality review
   - Security assessment
   - Performance recommendations

2. Feature Development
   - Requirements analysis
   - Repository investigation
   - Implementation planning
   - Human approval workflow
   - Implementation and verification

3. Payload Collection
   - Content modelling
   - Relationship design
   - Lifecycle hooks
   - Editorial workflows
   - Role-based access control

4. Release Check
   - Code quality verification
   - Functional readiness
   - Security assessment
   - Infrastructure assessment
   - Deployment readiness

#### Permission Configuration

- Created shared Claude Code settings.
- Configured Plan Mode as the default.
- Established allow, ask and deny rules.
- Restricted sensitive file access.
- Restricted destructive Git and Docker operations.
- Restricted AI-initiated pushes and deployments.
- Excluded personal Claude settings from Git.
- Validated JSON configuration syntax.

### Key Learnings

- Conversational AI versus agentic coding assistants.
- Persistent project context using CLAUDE.md.
- Reusable development workflows using SKILL.md.
- Project-level and local permission configuration.
- Human-in-the-loop software engineering.
- AI-assisted architecture and security reviews.
- AI-assisted feature planning and implementation.
- Release readiness assessment.
- Applying AI-assisted workflows to existing Drupal projects.

### Practical Verification

Claude Code configuration has been prepared locally.

Live Skill execution and permission enforcement
verification are deferred until authenticated Claude
Code access is available on the work laptop.

### Professional Application

The established workflows can be adapted to:

- Drupal custom module development.
- Drupal core and PHP upgrades.
- Headless Drupal and GraphQL development.
- Next.js application development.
- Website performance optimisation.
- Security and architecture reviews.
- Upsun deployment readiness assessments.

### Deferred Enhancements

- Live Claude Code execution.
- Model Context Protocol integrations.
- Specialised subagents.
- Automated development hooks.
- Advanced sandbox configuration.
- AI-assisted CI/CD workflows.

### Milestone

Established a version-controlled AI-assisted software
engineering framework combining persistent project
knowledge, reusable Skills, permission controls and
human approval workflows.

The configuration is ready for practical evaluation
on an authenticated Claude Code environment.


## Lesson 24 — Deployment and Presentation

**Status:** Completed — Proof of Concept
**Cloud Deployment:** Deferred
**Live Claude Verification:** Deferred

### Objectives

- Consolidate technical knowledge.
- Perform final application verification.
- Understand production deployment requirements.
- Finalise project documentation.
- Prepare a professional growth presentation.

### Deliverables

- Functional ModuKitchen proof of concept.
- Final project README.
- Deployment architecture and documentation.
- Production readiness assessment.
- Professional growth presentation outline.
- Live application demonstration plan.
- Future development roadmap.

### Key Learnings

- Integrated Payload CMS and Next.js architecture.
- PostgreSQL migration workflows.
- Differences between local and cloud infrastructure.
- Persistent media storage requirements.
- Production email configuration requirements.
- Release readiness and security considerations.
- Communicating technical achievements to stakeholders.

### Final Project Achievements

- Eleven Payload CMS collections.
- Three global configurations.
- Four reusable CMS blocks.
- Three application user roles.
- Five inquiry lifecycle statuses.
- Customer quotation and inquiry management.
- Local transactional email notifications.
- Four custom Claude Skills.
- Shared AI permission configuration.
- Version-controlled project documentation.

### Verification

Record actual results for:

- TypeScript checks.
- ESLint checks.
- Production build.
- Final manual smoke tests.

Comprehensive regression testing remains deferred.

### Outstanding Work

- Live Claude Code execution and permission verification.
- Cloud infrastructure provisioning.
- Production database migrations.
- Persistent media storage.
- Production email delivery.
- Production rate limiting and bot protection.
- Security and regression testing.
- Privacy and operational requirements.

### Final Milestone

Completed the fast-track professional growth
roadmap and developed a functional local proof
of concept demonstrating modern CMS development,
full-stack engineering, business workflows and
structured AI-assisted development configuration.

