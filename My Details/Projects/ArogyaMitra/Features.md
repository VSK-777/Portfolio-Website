---
title: "ArogyaMitra Features"
---
- **4-Role RBAC & REST API:** Secures Patient, Doctor, Receptionist, and Admin workflows across 17 Spring Boot controllers (63 REST endpoints) and 28 PostgreSQL entities.
- **Clinical AI & Voice Intake:** Combines Groq Whisper audio transcription, LangChain4j, and a Dockerized FastAPI service (Apache PDFBox) for automated medical summaries.
- **Real-Time Queue Broadcasts:** Delivers live token and consultation status updates over STOMP WebSockets (`/ws-hospital`) with Bucket4j rate limiting and Caffeine caching.
- **Presigned Document Storage:** Generates short-lived presigned access URLs for sensitive medical documents stored in Supabase Storage via S3Client/S3Presigner.
