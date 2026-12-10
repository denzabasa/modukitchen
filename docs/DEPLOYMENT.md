
# Deployment Guide

## Current Deployment Status

ModuKitchen currently runs as a local proof of concept.

Production deployment has not been completed.

## Local Infrastructure

- Next.js and Payload CMS run using Node.js.
- PostgreSQL runs using Docker Compose.
- Mailpit provides local email testing.
- Uploaded media is stored locally.
- Private attachments use separate local storage.

## Proposed Cloud Infrastructure

- Vercel: Application hosting.
- Neon: Managed PostgreSQL.
- Vercel Blob: Public media storage.
- Restricted object storage: Private attachments.
- Resend: Transactional email delivery.
- GitHub: Source control and deployment integration.

## Required Environment Configuration

Current application environment variables include:

- DATABASE_URL
- PAYLOAD_SECRET
- APP_URL
- SMTP_HOST
- SMTP_PORT
- SMTP_SECURE
- EMAIL_FROM_ADDRESS
- EMAIL_FROM_NAME
- INQUIRY_NOTIFICATION_EMAIL

Additional storage or email provider configuration
may be required during cloud integration.

Verify variable names against the actual source code.

Never commit production credentials.

## Database Migration Strategy

1. Review existing migration files.
2. Generate and review the required migrations.
3. Provision an isolated deployment database.
4. Apply migrations to the isolated database.
5. Verify the resulting schema.
6. Provision the initial administrator securely.
7. Populate demonstration content.
8. Verify relationships and access control.

Do not mix development schema push with production
migration workflows.

## Media Storage Strategy

Configure persistent object storage before enabling
media uploads on serverless hosting.

Transfer existing public media as required.

Private inquiry attachments must remain protected
by appropriate access controls.

## Proposed Deployment Workflow

1. Complete cloud infrastructure configuration.
2. Review application security.
3. Verify database migrations.
4. Configure environment variables.
5. Connect the GitHub repository to Vercel.
6. Configure build and runtime settings.
7. Deploy to a protected staging environment.
8. Populate demonstration content.
9. Perform functional and security smoke tests.
10. Review release readiness.

## Production Release Blockers

- Persistent cloud media storage.
- Production database provisioning.
- Verified database migrations.
- Initial administrator provisioning.
- Production email configuration.
- Distributed rate limiting.
- Bot protection.
- Privacy and data retention requirements.
- Security and regression verification.

Production quotation submissions must remain
disabled until security requirements are addressed.

## Rollback Considerations

- Preserve database backups.
- Retain previous deployment versions.
- Review migration compatibility.
- Document recovery procedures.

Application rollback does not automatically
reverse database schema changes.

## References

- https://payloadcms.com/docs/production/deployment
- https://payloadcms.com/docs/database/migrations
- https://vercel.com/docs

## Conclusion

ModuKitchen is suitable for a controlled local
demonstration, subject to final verification.

Cloud deployment and production hardening are
planned follow-up milestones.
