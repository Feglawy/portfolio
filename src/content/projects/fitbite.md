---
title: FitBite
summary: A multi-service food and nutrition application with a containerized backend, asynchronous integrations, and CI/CD.
tags: [Bun, Express.js, TypeScript, PostgreSQL, Prisma, Redis, RabbitMQ, Object Storage,Firebase Cloud Messaging, Docker, GitHub Actions, k6.]
thumbnail: /projects/fitbite/fitbite.jpeg
repo: https://github.com/FCAI-Grad-Project
order: 1
---
## Overview

FitBite is a food and nutrition platform developed as a six-person graduation project. It combines a mobile application and an administrative dashboard with backend services and AI-powered food recognition.

The system was designed to bring together user management, food-related data, and asynchronous communication with AI services.

## The problem

The project required integrating multiple components into a single application while keeping the backend maintainable and capable of handling concurrent requests.

One of the main challenges was coordinating communication between the backend and the AI component without tightly coupling the two systems.

## My role

I worked as the Backend and DevOps Engineer and served as the team lead.

My responsibilities included:

- Designing the database structure and data models.
- Implementing authentication.
- Designing and integrating RabbitMQ-based communication.
- Building the backend infrastructure and Docker environment.
- Establishing CI/CD workflows using GitHub Actions.
- Developing and validating the backend test suite.
- Conducting load and performance testing.

## Technical approach

The backend was built using Bun, Express.js, and TypeScript, with PostgreSQL and Prisma for data persistence.

Redis and MinIO were integrated into the infrastructure, while RabbitMQ handled asynchronous communication between backend components and the AI integration.

I used Docker to manage the application environment and GitHub Actions to automate the CI/CD workflow.

For testing, I designed and reviewed more than 500 unit and integration test cases, using AI-assisted development to help implement and expand the suite.

## Challenges and decisions

One important challenge was demonstrating the AI integration without having access to an affordable GPU-enabled VPS.

For the demonstration, I ran the inference model locally and used SSH tunneling to connect it to the backend hosted on the VPS. This allowed us to demonstrate the integration without paying for GPU infrastructure.

I also focused on separating asynchronous communication from the main request flow using RabbitMQ.

## Outcome

- Built and integrated the backend infrastructure for the graduation project.
- Established automated CI/CD workflows.
- Developed a test suite containing 500+ unit and integration test cases.
- Achieved 1.36 seconds p95 latency at 6,000 virtual users in a k6 load test, with a 0% failure rate.

## What I learned

This project strengthened my experience with backend architecture, asynchronous communication, infrastructure automation, and performance testing.

It also taught me how to work around infrastructure limitations while still delivering a functional demonstration.
