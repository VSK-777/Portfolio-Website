---
title: "AIAlgoCoach"
short_description: "An AI Powered Java Full Stack competitive programming analytics and personalized mentorship platform."
github: "https://github.com/VSK-777/AIAlgoCoach"
demo: "https://ai-algo-coach.vercel.app/"
---
AIAlgoCoach is an AI Powered Java Full Stack application that aggregates competitive programming submissions via the Codeforces API and transforms them into actionable performance analytics and personalized study roadmaps.

## Architecture & Implementation
- Engineered a **Java 25 (Virtual Threads)** + **Spring Boot 4.1** backend featuring **Spring AI** + **Groq Llama 3.1** roadmap generation, **JWT refresh rotation**, and **OWASP XSS sanitization**.
- Hardened reliability with **Resilience4j** circuit breakers and retries, **Bucket4j** rate limiting, **Caffeine** caching, **Flyway** schema migrations on **Neon PostgreSQL**, **Spring Boot Actuator / Prometheus** metrics, and **8 JUnit / Testcontainers** test suites.
- Built 4 interactive **React 19 + Recharts** analytics dashboards (rating progression, topic radar, difficulty distribution, and activity heatmap) deployed on Vercel and Render.
