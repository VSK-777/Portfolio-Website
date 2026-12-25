---
title: "AIAlgoCoach"
category: "AI EdTech · Individual Full-Stack"
status: "Live Deployed Full-Stack"
short_description: "Individual Java 25 & Spring Boot 4.1 competitive programming analytics and Resilience4j-guarded Spring AI mentorship platform."
problem: "Competitive programmers frequently plateau because raw Codeforces submission logs do not clearly surface weak algorithmic tags, rating trends, or structured weekly drills."
objective: "Transform raw Codeforces submission and contest history into interactive algorithmic analytics and fault-tolerant Spring AI training plans."
contribution: "Sole developer responsible for the Java 25 Virtual Threads backend, Spring Security JWT filter chain, Resilience4j/Bucket4j protection, Spring AI + Groq Llama 3.1 mentor prompts, Flyway Neon PostgreSQL schema, 8 JUnit/Testcontainers tests, and React 19 + Recharts frontend."
architecture:
  - "React 19 + Vite + 4 Recharts Views (Vercel)"
  - "Spring Security Auth0 JWT + Bucket4j + LoginRateLimitFilter"
  - "Spring Boot 4.1 (Java 25) + Resilience4j + Caffeine + Spring AI"
  - "Neon PostgreSQL (Flyway V1) + Codeforces API + Groq Llama 3.1 + Prometheus"
github: "https://github.com/VSK-777/AIAlgoCoach"
demo: "https://ai-algo-coach.vercel.app/"
demo_label: "Live Application"
docs: "https://github.com/VSK-777/AIAlgoCoach#readme"
evidence:
  - capability: "Resilience4j Circuit Breaker & Spring AI"
    detail: "@CircuitBreaker and @Retry fallback methods wrapping Spring AI ChatClient Groq calls"
    fileLabel: "AiMentorService.java"
    url: "https://github.com/VSK-777/AIAlgoCoach/blob/main/backend/src/main/java/com/vsk/cpanalyzer/service/AiMentorService.java"
  - capability: "JWT Auth, CSP & Filter Chain"
    detail: "Stateless Spring Security filter chain with Auth0 JWT & login throttling"
    fileLabel: "SecurityConfig.java"
    url: "https://github.com/VSK-777/AIAlgoCoach/blob/main/backend/src/main/java/com/vsk/cpanalyzer/config/SecurityConfig.java"
  - capability: "Bucket4j Per-User AI Rate Limiting"
    detail: "10 req/min token-bucket interceptor backed by Caffeine cache"
    fileLabel: "AiRateLimitInterceptor.java"
    url: "https://github.com/VSK-777/AIAlgoCoach/blob/main/backend/src/main/java/com/vsk/cpanalyzer/security/AiRateLimitInterceptor.java"
  - capability: "Versioned PostgreSQL Migrations"
    detail: "Initial relational schema managed by Flyway on Neon PostgreSQL"
    fileLabel: "V1__init.sql"
    url: "https://github.com/VSK-777/AIAlgoCoach/blob/main/backend/src/main/resources/db/migration/V1__init.sql"
  - capability: "Automated Unit & Testcontainers Suites"
    detail: "8 Java test classes covering PostgreSQL integration, JWT auth, and AI service loading"
    fileLabel: "backend/src/test"
    url: "https://github.com/VSK-777/AIAlgoCoach/tree/main/backend/src/test/java/com/vsk/cpanalyzer"
---
AIAlgoCoach is an independently built **Java 25 + Spring Boot 4.1** application that ingests live **Codeforces API** submissions and contest history to generate interactive analytics and personalized **Spring AI** training plans.

### Engineering Depth
- **Resilient AI Pipeline:** Combines `Spring AI` (`spring-ai-starter-model-openai` targeting **Groq Llama 3.1**) with **Resilience4j** `@CircuitBreaker` + `@Retry` graceful fallbacks (`AiMentorService`) and **Bucket4j** (`AiRateLimitInterceptor`, 10 req/min/user) backed by **Caffeine** caches.
- **Security, Data & Testing:** Implements Auth0 `java-jwt` stateless authentication, OWASP HTML sanitization, **Flyway** migrations on **Neon PostgreSQL**, **Spring Boot Actuator + Prometheus** metrics, and **8 JUnit 5 / Testcontainers** test suites alongside **4 React 19 + Recharts** analytics modules (`RatingChart`, `TopicRadar`, `DifficultyDonut`, `ActivityHeatmap`).
