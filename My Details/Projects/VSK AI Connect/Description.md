---
title: "VSK AI Connect"
category: "Real-Time Messaging · TechnoHacks Task 6"
status: "Internship Capstone Deliverable"
short_description: "TechnoHacks Internship Task 6 capstone featuring multi-room Netty Socket.IO messaging, live presence tracking, and a stateful Groq Llama 3.3 REST AI assistant."
problem: "Standard HTTP polling creates lag in collaborative chat rooms, while stateless LLM calls lose conversational history across direct messaging workflows."
objective: "Provide low-latency multi-room Socket.IO messaging with JWT handshake security and stateful Groq Llama 3.3 conversational assistance."
contribution: "Sole developer for TechnoHacks Solutions Task 6: implemented the Java 21 / Spring Boot 4.1 REST & Netty Socket.IO server, JWT WebSocket handshake authentication, RestTemplate-based Groq Llama 3.3 + sliding-context MemoryService, PostgreSQL entities, and React UI."
team_context: "Built as Task 6 (flagship capstone) during the TechnoHacks Solutions internship (May–Jun 2026); featured here as a standalone full-stack architecture alongside the internship summary."
architecture:
  - "React 19 + Socket.IO Client + Tailwind CSS (Vercel)"
  - "Spring Security + Auth0 JWT Handshake Token Verification"
  - "Spring Boot 4.1 (Java 21) + Netty Socket.IO (17 REST Endpoints)"
  - "PostgreSQL (6 JPA Entities) + Groq Llama 3.3 REST (RestTemplate + MemoryService)"
github: "https://github.com/VSK-777/TechnoHacks-Internship/tree/main/Task-6%20Create%20a%20Chat%20Application"
demo: "https://vsk-connect-ai.vercel.app/"
demo_label: "Live Application"
docs: "https://github.com/VSK-777/TechnoHacks-Internship/blob/main/Task-6%20Create%20a%20Chat%20Application/README.md"
evidence:
  - capability: "JWT-Authenticated Socket.IO Events"
    detail: "Netty Socket.IO connect/disconnect presence tracking, room join/leave, and token verification"
    fileLabel: "SocketIOService.java"
    url: "https://github.com/VSK-777/TechnoHacks-Internship/blob/main/Task-6%20Create%20a%20Chat%20Application/backend/src/main/java/com/vskconnect/socket/SocketIOService.java"
  - capability: "Stateful Groq Llama 3.3 Integration"
    detail: "RestTemplate Groq chat completions paired with per-user sliding MemoryService context"
    fileLabel: "AIChatService.java"
    url: "https://github.com/VSK-777/TechnoHacks-Internship/blob/main/Task-6%20Create%20a%20Chat%20Application/backend/src/main/java/com/vskconnect/ai/AIChatService.java"
  - capability: "Per-User Conversation Memory"
    detail: "In-memory interaction window supplying conversational context into prompt builder"
    fileLabel: "MemoryService.java"
    url: "https://github.com/VSK-777/TechnoHacks-Internship/blob/main/Task-6%20Create%20a%20Chat%20Application/backend/src/main/java/com/vskconnect/memory/MemoryService.java"
  - capability: "Spring Security & Stateless REST"
    detail: "Security filter chain protecting 17 REST endpoints across 6 PostgreSQL entities"
    fileLabel: "SecurityConfig.java"
    url: "https://github.com/VSK-777/TechnoHacks-Internship/blob/main/Task-6%20Create%20a%20Chat%20Application/backend/src/main/java/com/vskconnect/security/SecurityConfig.java"
---
**VSK AI Connect** is the **Task 6 capstone project** developed during the **TechnoHacks Solutions internship (May–Jun 2026)**, combining real-time room messaging with an integrated conversational AI assistant.

### Engineering Highlights
- **Real-Time Socket.IO Engine:** Runs a **Netty Socket.IO (`2.0.14`)** server alongside Spring Boot **17 REST endpoints** and **6 PostgreSQL JPA entities**, validating JWT handshakes on connect and broadcasting live online presence and room events.
- **Groq Llama 3.3 + Contextual Memory:** Routes direct AI room messages through `AIChatService` (`RestTemplate` + `PromptBuilder` + per-user `MemoryService`) so multi-turn chats preserve prior context, deployed cleanly across Docker, Render, and Vercel.
