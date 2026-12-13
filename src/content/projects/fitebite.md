---
title: FitBite
summary: A multi-service food and nutrition application with a containerized backend, asynchronous integrations, and CI/CD.
tags: [Bun, Express, PostgreSQL, Prisma, RabbitMQ, Redis, Docker]
order: 1
---

## Overview

FitBite is a graduation project built by a six-person team. It combines a Flutter mobile application, a React admin dashboard, and a backend made up of services and supporting infrastructure.

## My role

I led the backend and DevOps work. My responsibilities included database design, authentication, testing, deployment and CI/CD setup, and the design and integration of RabbitMQ-based communication with the AI component developed by a teammate.

## Technology

The backend uses Bun, Express.js with TypeScript, Prisma, and PostgreSQL. The supporting stack includes Redis, RabbitMQ, MinIO, Docker, and GitHub Actions. The application also integrates Firebase Cloud Messaging.

## Engineering work

- Designed the database schema and implemented authentication.
- Designed and integrated RabbitMQ messaging between the backend and the AI component.
- Set up containerized services and deployment infrastructure.
- Added automated CI/CD with GitHub Actions.
- Worked on backend testing and load testing with k6.

## Performance testing

In the recorded k6 benchmark, the backend reached **1.36 seconds p95 latency at 1,000 virtual users**, with a **0% failure rate** in that test run. This is a result from the specific benchmark configuration, not a claim about all production traffic.

## What I focused on

The main engineering challenge was coordinating multiple services and integrations while keeping the development and deployment process repeatable. I focused on clear service boundaries, reliable messaging, and testing the backend under load.
