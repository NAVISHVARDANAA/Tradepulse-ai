# Data safety working declaration

This document is a preparation aid. The Play Console answers must be reviewed
against the production build, Supabase project, Cloudflare logs and every
enabled provider before submission.

## Collection expected for approved account features

| Category | Example | Purpose | Required | Sharing |
| --- | --- | --- | --- | --- |
| Personal info | Email address | Authentication, account and security | Yes for private features | Processed by Supabase |
| App activity | Watchlists, preferences, paper-investing and research actions | App functionality | Feature-dependent | Processed by Supabase |
| App information and performance | Security, reliability and server logs | Security, fraud prevention, diagnostics | Operational | Processed by Supabase and Cloudflare |
| User communications | Support, privacy and pilot requests | Support and account management | User initiated | Processed by Supabase |

## Current negative declarations

- No advertising identifier or advertising SDK.
- No contacts, call logs, SMS, location, health, camera or microphone access.
- No real payment-card, bank-account, brokerage-account or identity-document
  collection in the Android application.
- No sale of personal data.
- Data is encrypted in transit.
- Approved users can initiate access and deletion requests in the Data Control
  Center.

## Owner verification before Play submission

- Confirm exact Cloudflare request logging and retention.
- Confirm Supabase Auth/database backup and deletion retention.
- Reconcile optional analytics consent with the production configuration.
- Confirm all production data providers and subprocessors.
- Make the final Play Console declaration match the public privacy policy.
