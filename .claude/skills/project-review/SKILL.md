
---
name: project-review
description: Review ModuKitchen architecture, code quality, security, performance and maintainability without modifying source files.
disable-model-invocation: true
---

# ModuKitchen Project Review

## Objective

Perform a structured, read-only technical review
of the ModuKitchen application.

## Step 1: Understand the Project

- Read CLAUDE.md.
- Review relevant project documentation.
- Inspect package.json.
- Understand the application architecture.
- Consult the built-in Payload CMS skill when needed.
- Inspect the current Git status.

## Step 2: Review Architecture

Evaluate:

- Separation of concerns.
- Collection schemas and relationships.
- Reusable components and utilities.
- Server and Client Component boundaries.
- Business services.
- Database interaction.
- Application routing.
- Code organisation.

## Step 3: Review Code Quality

Check for:

- Unsafe TypeScript patterns.
- Duplicated code.
- Unnecessary complexity.
- Missing error handling.
- Inconsistent naming conventions.
- Incorrect relationship type handling.
- Unnecessary client-side JavaScript.
- Missing or outdated documentation.

## Step 4: Review Security

Check for:

- Incorrect access control.
- Unauthorised access to private content.
- Unsafe privileged Local API operations.
- Missing server-side validation.
- Sensitive data exposure.
- Insecure relationship handling.
- Insufficient rate limiting.
- Production security concerns.

Preserve existing production safeguards.

## Step 5: Review Performance

Evaluate:

- Unnecessary database queries.
- Excessive relationship population depth.
- Missing pagination.
- Image optimisation.
- Unnecessary client-side rendering.
- Repeated data fetching.
- Potential caching opportunities.

Distinguish confirmed performance problems
from potential optimisation opportunities.

## Step 6: Review Testing

Evaluate:

- Existing unit tests.
- Integration test coverage.
- End-to-end test coverage.
- Missing regression tests.
- Test database isolation.

Do not execute tests without approval.

## Step 7: Produce Review Report

Provide the following sections:

1. Executive Summary
2. Architecture Assessment
3. Strengths
4. Critical Findings
5. High-Priority Findings
6. Medium-Priority Findings
7. Low-Priority Findings
8. Recommended Next Steps

For each finding, include:

- Severity
- Category
- File path and line number when available
- Description
- Potential impact
- Recommended resolution

Distinguish confirmed findings from assumptions.

Prioritise recommendations according to
business impact, security and implementation effort.

## Restrictions

- Do not modify source files.
- Do not install dependencies.
- Do not commit or push changes.
- Do not deploy the application.
- Do not perform database mutations.
- Do not access production systems.
- Do not inspect real credentials.
- Do not access private customer information.
- Do not claim verification without evidence.

This skill is strictly for investigation,
assessment and recommendations.
