---
title: Bank-grade KYC platform
summary: Eight Spring Cloud microservices in production at two major Bangladeshi banks, with face liveness, face matching, national ID OCR and verification, and Bangla transliteration.
company: Independent contract
role: Contract engineer
period: 2019 – 2020
sector: Banking · FinTech
sectorKind: finance
stack: [Java, Spring Cloud, Microservices, Flutter, Computer vision, OCR]
logline: "Microservices for two Bangladeshi banks: face liveness, national ID OCR and Bangla transliteration."
branch: contract
order: 5
---

## Context

Banks need to verify customers remotely, quickly and to regulatory standards. This KYC (Know Your Customer) system runs in production at two of the major commercial banks in Bangladesh.

## What I built

- A **microservice architecture** of eight Spring Cloud services behind a single API backend.
- A **web portal** for bank staff, and **mobile SDKs for Android and iOS** built in Flutter so banks can embed onboarding in their own apps.
- **Face-liveness detection** to confirm a real person is present during onboarding.
- A **face ID service** that enrolls customers and matches new selfies against them, with vectorised search in NumPy.
- **Fingerprint and national ID verification** integrations, so onboarding checks a customer against official identity records.
- An **OCR system for national ID cards** to capture identity data automatically.
- A **Bangla transliteration engine** to handle names and addresses across scripts.

The national ID OCR is also used by an agritech company in Bangladesh.
