# PinWay Deployment Notes — Historical, Not Validated

> **Status: do not use this file as deployment instructions.** This document preserves the fact that a Railway deployment path was explored, but the steps below have not been validated as a working, safe, or production deployment.

## Current project status

PinWay is a prototype and acquisition-preparation project. The repository does not implement Stripe Issuing, virtual-card issuance, Visa network authorization, settlement, or live payment processing. There is no verified Stripe Issuing integration in the codebase.

The `DEMO_MODE` configuration flag and deployment files do not by themselves create a secure or production-ready payment environment.

## What was previously proposed

An earlier version of this guide described a Railway deployment, PostgreSQL provisioning, demo-mode environment variables, and a possible Stripe Issuing test flow. Those instructions included claims about cost, timing, and valuation that were not substantiated. They have been removed and must not be relied on.

## If a buyer or engineer wants to run the prototype

A qualified engineer should first:
1. Review the current README and SETUP guide.
2. Review `.env.example` and create fresh local development credentials outside source control.
3. Inspect Docker and Railway configuration for current compatibility and security.
4. Confirm that only simulated data and no real funds or payment credentials are used.
5. Run migrations and tests in a disposable development environment only after reviewing their effects.
6. Record the exact environment, commands, test results, and known failures.

No public deployment URL, operational availability, cost estimate, or completion time is represented here.

## Payment integrations

Do not add Stripe Issuing, a card-network, issuer, acquirer, ATM, or POS connection based on this document. Any such integration would require a separately designed and verified buyer-led project with appropriate partner approvals, security controls, and regulatory analysis.

## Acquisition positioning

The intended transaction is a potential transfer of PinWay software and related intellectual-property assets to an established buyer. The buyer would evaluate and fund any production deployment, payment infrastructure, certifications, and regulated operations.
