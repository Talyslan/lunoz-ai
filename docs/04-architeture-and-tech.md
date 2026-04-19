# 🏗️ Architecture & Tech Stack

## High-Level Architecture

The system is designed as a **modular monolith**, enabling scalability while maintaining clear separation of concerns:

- **Backend** – Handles API endpoints, external integrations, business logic, testing, and data processing
- **Database** – Stores structured data with defined relationships
- **DevOps/Infrastructure** – Manages deployment, CI/CD, and monitoring

This architecture allows the system to evolve incrementally without sacrificing maintainability or performance.

## Backend Architecture

- Centralizes all business logic and domain rules
- Exposes secure API endpoints (REST)
- Handles integrations (WhatsApp, AI providers, etc.)
- Manages database operations (CRUD)
- Supports horizontal scaling if needed

## Project Structure

A **domain-driven, modular structure** where each feature is isolated and self-contained.

---

## Tech Stack

```bash
/
├─/src
│ ├─/modules                 # Domain-based modules (feature-driven)
│ │ ├─/whatsapp              # WhatsApp integration and message handling
│ │ ├─/finance               # Financial domain (transactions, logic)
│ │ ├─/ai                    # AI orchestration and providers
│ │ └─/...                   # Future modules
│ │
│ ├─/shared                  # Shared utilities across modules
│ │ ├─/errors
│ │ ├─/utils
│ │
│ ├─/infra                   # Infrastructure layer (technical concerns)
│ │ ├─/logging
│ │ ├─/database
│ │
│ ├─/config                  # Application configuration
│ │ └─ env.ts
│ │
│ └─ server.ts               # Application entry point
│
├─/docs                      # Project documentation
├─/specs                     # Project rules references to coding agents and tasks
├─/prisma                    # Database models and migrations
├─/public                    # Static assets
├─/README.md                 # Project overview and instructions
├─/CONTRIBUTING.md           # Project contributing and instructions
├─/AGENTS.md                 # Project rules to coding agents
├─/LICENSE                   # MIT license
├─/.github                   # GitHub workflows and templates
```

## Each module can optionally include

- domain/ → entities, interfaces, value objects
- application/ → use cases / services
- infra/ → implementations (repositories, providers)
- presentation/ → routes, controllers, validation

### Backend

- Runtime: Node.js with Typescript
- Framework: Fastify
- ORM: Prisma
- API: REST
- Testing: Vitest

### DevOps

- CI/CD: GitHub Actions
- Deployment: VPS with Docker
- Monitoring: Sentry

### Good Practices

- Pre-commit hooks: Lefthook
- Test coverage: Minimum 75%
- Code quality: Clean code principles, meaningful naming, and consistent folder structure
- Architecture: Modular design with clear boundaries and separation of concerns
- Formatting: Prettier + Eslint
