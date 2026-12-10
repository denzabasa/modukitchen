
---
name: payload-collection
description: Design, implement and review Payload CMS collections, fields, relationships, lifecycle hooks, validation and access control using ModuKitchen development standards.
disable-model-invocation: true
---

# ModuKitchen Payload Collection Development

## Objective

Design and implement secure, maintainable and
reusable Payload CMS content models that follow
the existing ModuKitchen architecture.

## Phase 1: Understand the Requirements

Identify:

- Business purpose
- Collection name
- Collection slug
- Content management requirements
- Required and optional fields
- Relationships with existing collections
- Publication requirements
- Administrative requirements
- User roles and permissions
- Acceptance criteria

Ask clarifying questions when essential
requirements are missing.

## Phase 2: Repository Investigation

Read:

- CLAUDE.md
- Relevant project documentation
- .claude/skills/payload/SKILL.md
- Relevant Payload reference documentation

Inspect:

- src/payload.config.ts
- src/collections/
- src/access/
- src/hooks/
- src/fields/
- src/constants/
- src/validation/
- src/utilities/
- src/payload-types.ts
- Existing relevant tests

Identify reusable fields, hooks, access control
functions and validation utilities.

Do not duplicate existing functionality.

## Phase 3: Content Model Design

Define the proposed collection structure.

For each field, consider:

- Field name
- Field type
- Label
- Description
- Required or optional
- Default value
- Validation requirements
- Unique constraints
- Index requirements
- Administrative visibility
- Field-level access control

Use appropriate Payload field types.

Consider whether reusable field configurations
would improve maintainability.

## Phase 4: Relationship Design

For each relationship, determine:

- Target collection
- Single or multiple relationship
- Required or optional relationship
- Relationship filtering
- Publication requirements
- Active or inactive content rules
- Relationship population depth
- Behaviour when related content is unavailable

Reuse existing relationship patterns.

Do not assume admin filterOptions provides
sufficient server-side validation or access control.

Validate business-critical relationships
before privileged writes.

Avoid unnecessary relationship population.

## Phase 5: Access Control

Define permissions for:

- Anonymous visitors
- Administrators
- Editors
- Sales users

Evaluate each operation independently:

- Read
- Create
- Update
- Delete

Consider field-level access control when
sensitive information is involved.

Reuse existing access control functions
when appropriate.

Apply least-privilege principles.

Preserve published and active content rules.

Never expose private customer information
through public APIs.

Use overrideAccess: false for public Local API
queries.

Explicitly justify privileged operations.

## Phase 6: Lifecycle Hooks

Determine whether lifecycle hooks are required.

Consider:

- beforeValidate
- beforeChange
- afterChange
- beforeDelete
- afterDelete
- afterRead

Use hooks for appropriate business requirements,
such as:

- Slug generation
- Data normalisation
- Reference number generation
- Status history tracking
- Business rule enforcement

Reuse existing hooks when possible.

Avoid unnecessary side effects, recursive
operations and duplicated business logic.

Preserve request and transaction context when
required by nested operations.

## Phase 7: Editorial Workflow

Determine whether the collection requires:

- Drafts
- Published content
- Version history
- Editorial permissions
- Active or inactive status
- Content ordering
- Featured content

Do not enable drafts and versions automatically.

Select the appropriate editorial behaviour
based on business requirements.

## Phase 8: Admin Interface Design

Configure an appropriate admin experience.

Consider:

- Administrative group
- Collection labels
- useAsTitle
- defaultColumns
- defaultSort
- Field descriptions
- Tabs and groups
- Sidebar fields
- Conditional field visibility
- Read-only fields
- Relationship filters

Keep the administrative interface intuitive
for editors and sales users.

Admin visibility and read-only settings must
not replace server-side access control.

## Phase 9: Implementation Plan

Present:

1. Business requirement summary
2. Proposed collection schema
3. Field definitions
4. Relationship definitions
5. Access control matrix
6. Required lifecycle hooks
7. Editorial workflow
8. Admin interface configuration
9. Database migration implications
10. Files to create or modify
11. Testing strategy
12. Risks and limitations

Stop and wait for explicit developer approval
before modifying files.

## Phase 10: Implementation

After receiving approval:

- Create or update the collection configuration.
- Follow existing TypeScript conventions.
- Reuse shared access control functions.
- Reuse existing hooks and utilities.
- Add appropriate field validation.
- Register new collections in payload.config.ts.
- Preserve existing collection behaviour.
- Regenerate Payload TypeScript types.
- Update the admin import map when required.

Never manually edit src/payload-types.ts.

Obtain separate approval before applying
database schema changes or migrations.

Do not perform destructive database operations.

## Phase 11: Verification

Request approval before executing commands.

Relevant commands include:

- pnpm generate:types
- pnpm generate:importmap
- pnpm check
- pnpm test:unit
- pnpm test:int
- pnpm build

Verify applicable functionality:

- Collection appears in Payload Admin.
- Documents can be created and updated.
- Required fields are validated.
- Unique constraints are respected.
- Relationships behave correctly.
- Lifecycle hooks execute correctly.
- Anonymous access is restricted appropriately.
- Role-based permissions are enforced.
- Draft content is not publicly exposed.
- REST and GraphQL responses are correct.
- Generated TypeScript types are accurate.
- Existing functionality remains unaffected.

Use the isolated test database for automated tests.

Report failed, skipped and unverified checks.

## Phase 12: Delivery Report

Provide:

- Collection summary
- Content model
- Access control matrix
- Implementation details
- Files created or modified
- Database migration considerations
- Verification results
- Manual testing instructions
- Known limitations
- Suggested Git commit message

Explain relevant Drupal equivalents when helpful.

## Restrictions

- Do not implement without developer approval.
- Do not manually edit generated Payload types.
- Do not weaken existing access control.
- Do not expose private information.
- Do not access real credentials.
- Do not modify production systems.
- Do not apply unapproved database migrations.
- Do not commit, push or deploy automatically.
- Do not claim successful verification without evidence.
