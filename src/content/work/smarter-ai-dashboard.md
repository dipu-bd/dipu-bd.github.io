---
title: Smarter AI fleet dashboard & Video SDK
summary: A real-time dashcam fleet platform with WebRTC live streaming and continuous playback. I architected the frontend and made video start 20× faster.
company: Smarter AI (acquired by Geotab)
role: Senior Software Engineer · Frontend lead
period: 2022 – 2024
sector: IoT · Real-time video
sectorKind: private
stack: [React, TypeScript, WebRTC, Material UI, Node.js, Google Maps]
metrics:
  - { value: '10 s → 0.5 s', label: 'video load time' }
  - { value: 'SDK', label: 'player shipped to third-party clients' }
  - { value: '2-person', label: 'frontend team I led' }
order: 2
---

## Context

Smarter AI (since acquired by Geotab) built AI-powered dashcams for fleets. Fleet managers needed to watch live and recorded footage, alongside vehicle data, from anywhere.

## What I built

- **Frontend architecture** for the fleet dashboard. I set the coding standards and led a two-person team as the product and feature set grew.
- **WebRTC live streaming** and **continuous, YouTube-style playback** across clips, with CAN bus and AI-generated event data overlaid, plus Google Maps tracking.
- A **client-side caching layer** that keeps playback responsive on intermittent connectivity.
- A **Video Player SDK** that exposes the same playback to third-party clients for easy integration.

## Impact

- Video load time dropped from **10 seconds to 500 ms**.
- I became the go-to person for frontend direction and problem-solving across the product.
- I automated Jira workflows to cut repetitive work and keep milestones on schedule.
