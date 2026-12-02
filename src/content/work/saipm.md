---
title: 'saipm: build & release system'
summary: An NPM-style package manager and CI/CD tool that unified 15+ C++, Android, iOS and Web projects and cut deployments from days to hours.
company: Smarter AI (acquired by Geotab)
role: Build & Release Engineer
period: 2022 – 2024
sector: Developer platform
sectorKind: private
stack: [Python, CMake, Gradle, Bash, Jenkins]
logline: "Built the build and release system that brought the company's projects under one pipeline."
branch: smarter-ai
order: 3
---

## Context

Smarter AI shipped across C++ libraries, Android, iOS and Web, and every project was built and released its own way. That made releases slow and integration fragile.

## What I built

- **saipm**, a Python-based build and dependency manager that works like NPM for every one of those platforms, including Linux and Raspberry Pi builds.
- **Jenkins-driven CI/CD** that enforces the same integration process for every project.
- Documentation of the build system across all supported platforms, with complete release notes for every release.

## Impact

- **15+ projects** moved onto one build system.
- Deployment time went from **several days to a few hours**.
- Integration issues fell by **over 50%**.
- I then stepped up to support frontend development, which led to my move into the frontend lead role.
