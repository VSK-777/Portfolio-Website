---
title: "ArogyaMitra"
category: "Healthcare Platform · Team Hackathon"
status: "VVIT Internal Hackathon · Among Top 40 Teams"
short_description: "Team-built outpatient hospital operations platform with 4-role RBAC, live STOMP WebSocket queues, presigned medical storage, and AI pre-consultation workflows."
problem: "Outpatient clinics often deal with manual appointment queues, unorganized pre-consultation intake, delayed triage context, and risky storage of medical documents."
objective: "Deliver a role-based outpatient hospital workflow with live STOMP token queues, presigned medical document storage, and AI-assisted pre-consultation intake."
contribution: "Engineered the Java 21 / Spring Boot 3.3 backend across 4-role RBAC security, STOMP WebSocket queue broadcasts, Supabase Storage presigned document URLs, Bucket4j rate limiting, and Groq Whisper + LangChain4j intake services; stabilized Docker deployment for the team's Python summarization service and connected React UI workflows."
team_context: "Team project selected among the Top 40 shortlisted teams (out of participating college teams, not a 40th-place rank or national SIH finals) at the VVIT Internal Hackathon. The standalone Python FastAPI summarizer (python-ai/Medical_Sumzr) was authored by a team member; NotificationService.java logs SMS/email alerts in demo stub mode (no live MSG91 OTP or Cloudflare R2)."
architecture:
  - "React 19 + TypeScript UI (Vercel)"
  - "Spring Security JWT + Bucket4j + 4-Role RBAC"
  - "17 Spring Boot Controllers (63 Endpoints) + STOMP /ws-hospital"
  - "PostgreSQL (28 Entities) + Supabase S3 + Groq Whisper/LLM + Teammate FastAPI"
github: "https://github.com/VSK-777/ArogyaMitra"
demo: "https://sih-arogya-mitra.vercel.app/"
demo_label: "Live Application"
docs: "https://github.com/VSK-777/ArogyaMitra#readme"
evidence:
  - capability: "4-Role RBAC & JWT Security"
    detail: "Role gates for Patient, Doctor, Receptionist, and Admin routes plus BCrypt & CSP headers"
    fileLabel: "SecurityConfig.java"
    url: "https://github.com/VSK-777/ArogyaMitra/blob/main/hospital-backend/src/main/java/com/hospital/security/SecurityConfig.java"
  - capability: "API Rate Limiting"
    detail: "Request throttling filter protecting auth and clinical endpoints"
    fileLabel: "RateLimitFilter.java"
    url: "https://github.com/VSK-777/ArogyaMitra/blob/main/hospital-backend/src/main/java/com/hospital/security/RateLimitFilter.java"
  - capability: "Real-Time Queue Broadcasts"
    detail: "STOMP WebSocket broker configuration at /ws-hospital for live token updates"
    fileLabel: "WebSocketConfig.java"
    url: "https://github.com/VSK-777/ArogyaMitra/blob/main/hospital-backend/src/main/java/com/hospital/config/WebSocketConfig.java"
  - capability: "Presigned S3 Medical Storage"
    detail: "AWS SDK S3Client & S3Presigner integrating private Supabase Storage buckets"
    fileLabel: "SupabaseStorageService.java"
    url: "https://github.com/VSK-777/ArogyaMitra/blob/main/hospital-backend/src/main/java/com/hospital/integration/storage/SupabaseStorageService.java"
  - capability: "Groq Clinical AI Integration"
    detail: "LangChain4j OpenAiChatModel targeting Groq API for structured intake questions"
    fileLabel: "GroqAIService.java"
    url: "https://github.com/VSK-777/ArogyaMitra/blob/main/hospital-backend/src/main/java/com/hospital/integration/ai/GroqAIService.java"
---
ArogyaMitra is a team-developed healthcare management system (selected **among the Top 40 shortlisted teams at the VVIT Internal Hackathon**) built to modernize outpatient scheduling, pre-consultation symptom intake, live token queues, and medical document workflows.

### Engineering Scope & Attribution
- **Core Backend & Integration (My Work):** Built Spring Boot 3.3.4 REST modules across **17 controllers (63 endpoints)** and **28 PostgreSQL JPA entities**, **4-role RBAC** (`PATIENT`, `DOCTOR`, `RECEPTIONIST`, `ADMIN`), **STOMP WebSockets** (`/ws-hospital`), **Supabase Storage** presigned document links (`S3Client`/`S3Presigner`), **Groq Whisper** speech-to-text + **LangChain4j** triage questioning, and **5 JUnit / Spring Security** test suites.
- **Team & Scope Clarity:** The Python FastAPI clinical PDF summarization microservice (`python-ai/Medical_Sumzr` with `Falconsai/medical_summarization`) was written by a team member and wired into Java via `MedicalDocumentSummarizationService`; notification alerts run as local/demo logger stubs rather than live MSG91 SMS.
