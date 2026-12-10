
# ModuKitchen

A modern full-stack CMS and lead-generation website
built using Payload CMS, Next.js and PostgreSQL.

ModuKitchen was developed as a professional growth
proof of concept to explore modern CMS architecture,
full-stack development and AI-assisted engineering.

## Project Objectives

- Explore modern alternatives to traditional CMS platforms.
- Develop a code-first content management architecture.
- Build a full-stack application using Next.js.
- Implement business-oriented application workflows.
- Establish reusable AI-assisted development practices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Payload CMS 3 | Content management |
| Next.js 16 | Full-stack application |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling and design system |
| PostgreSQL 16 | Relational database |
| Docker Compose | Local infrastructure |
| Mailpit | Local email testing |
| Vitest | Unit and integration testing |
| Playwright | End-to-end testing |
| Claude Code | AI-assisted development configuration |
| GitHub | Version control |

## Features

### Public Website

- CMS-managed homepage and dynamic pages.
- Project portfolio with category filtering.
- Individual project detail pages.
- Kitchen design catalogue.
- Kitchen design detail pages.
- Services and materials pages.
- Responsive navigation and layouts.
- Customer quotation form.

### Content Management

- Eleven Payload collections.
- Three global configurations.
- Four reusable page builder blocks.
- Draft and published content.
- Media management.
- Relationship-based content modelling.
- Role-based access control.

### Business Workflows

- Customer inquiry submission.
- Server-side input validation.
- Unique inquiry reference numbers.
- Inquiry status management.
- Status history tracking.
- Quotation amount management.
- Customer confirmation emails.
- Staff notification emails.

### AI-Assisted Development

- Persistent project context using CLAUDE.md.
- Built-in Payload CMS Skill.
- Custom Project Review Skill.
- Custom Feature Development Skill.
- Custom Payload Collection Skill.
- Custom Release Check Skill.
- Shared Claude permission configuration.
- Human-in-the-loop development workflow.

Live Claude Code execution remains pending.

## Getting Started

### Prerequisites

- Node.js 24
- pnpm 10
- Docker and Docker Compose
- Git

### Installation

1. Clone the repository.
2. Install the required Node.js version.
3. Install dependencies using pnpm install.
4. Configure local environment variables.
5. Start PostgreSQL and Mailpit using Docker Compose.
6. Start the application using pnpm dev.
7. Provision an administrator account.
8. Populate the required CMS content and media.

A fresh installation requires verification of the
initial administrator provisioning process.

The homepage requires a published Pages document
with the slug "home".

## Local Services

| Service | Address |
|---|---|
| Website | http://localhost:3000 |
| Payload Admin | http://localhost:3000/admin |
| PostgreSQL | localhost:5433 |
| Mailpit SMTP | localhost:1030 |
| Mailpit Dashboard | http://localhost:8030 |

## Development Commands

- pnpm dev
- pnpm check
- pnpm build
- pnpm generate:types
- pnpm generate:importmap
- pnpm test:unit
- pnpm test:int
- pnpm test:e2e

Integration and end-to-end tests must use the
isolated test database.

## Documentation

- docs/PROJECT.md
- docs/ARCHITECTURE.md
- docs/ROADMAP.md
- docs/WORKFLOW.md
- docs/TRAINING-LOG.md
- docs/AI-DEVELOPMENT.md
- docs/DEPLOYMENT.md

## Project Status

Functional local proof of concept.

The project is intended for technical demonstration
and professional development.

It is not currently intended for commercial
production use.

## Known Limitations

- Production quotation submissions are disabled.
- Production-grade rate limiting is pending.
- Bot protection is pending.
- Production media storage is pending.
- Production email configuration is pending.
- Database migration and provisioning workflows
  require verification.
- Public inquiry attachment uploads are deferred.
- Comprehensive regression testing is deferred.
- Live Claude Code verification is deferred.

## Author

Dennis Abasa

Developed as part of a professional growth roadmap
focused on modern CMS platforms, full-stack
development and AI-assisted software engineering.
