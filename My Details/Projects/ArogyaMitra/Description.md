---
title: "ArogyaMitra"
short_description: "AI-assisted Hospital Management System with 4-role RBAC, STOMP WebSocket queues, and clinical summaries."
github: "https://github.com/VSK-777/ArogyaMitra"
demo: "https://sih-arogya-mitra.vercel.app/"
---
ArogyaMitra is a team-built **Smart India Hackathon (SIH)** platform engineered to streamline outpatient hospital workflows through role-based access control, real-time queue broadcasts, and AI-assisted pre-consultation intake.

## Architecture & Contributions
- Architected a **4-role RBAC** backend (Patient, Doctor, Receptionist, Admin) across **17 controllers (63 REST endpoints)** and **28 PostgreSQL entities** in **Java 21 + Spring Boot 3.3**, backed by **Caffeine** caching, **Bucket4j** rate limiting, and **5 JUnit / Spring Security** test suites.
- Implemented live queue token updates using **STOMP WebSockets** (`/ws-hospital`) and secure presigned medical document links with **Supabase Storage** (`S3Client`/`S3Presigner`).
- Integrated **Groq Whisper** speech-to-text + **LangChain4j** alongside a Dockerized **Python FastAPI** clinical PDF summarization service (**Apache PDFBox**).
