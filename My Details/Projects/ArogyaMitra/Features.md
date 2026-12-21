---
title: "ArogyaMitra Features"
---
- **4-Role RBAC & REST API:** Secures Patient, Doctor, Receptionist, and Admin workflows across 17 Spring Boot controllers (63 REST endpoints), 28 PostgreSQL entities, and 5 JUnit/Spring Security test files.
- **Clinical Voice & AI Intake:** Combines Groq Whisper STT and LangChain4j clinical follow-up prompting in Java, integrated via REST with the team's Python FastAPI PDF summarizer (Apache PDFBox text extraction).
- **Real-Time Queue Broadcasts:** Delivers live token and consultation status updates over STOMP WebSockets (`/ws-hospital`) protected by Bucket4j rate limiting and Caffeine caching.
- **Presigned Document Storage:** Generates short-lived presigned URLs via AWS SDK S3Client/S3Presigner for medical uploads stored in a private Supabase Storage bucket (with demo logging stubs in NotificationService).
