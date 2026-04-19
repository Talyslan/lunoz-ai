# 🛣️ Roadmap & Decisions

## Roadmap

### MVP (Minimum Viable Product)

- Core features implemented:
  - Receive and process messages via WhatsApp (webhook)
  - Parse financial data from natural language (AI)
  - Create and store transactions (income/expense)
  - Basic confirmation responses to the user
- Basic database structure (users, transactions, messages)
- Logging and error handling for core flows

### Next (Short-term improvements)

- Transaction categorization (labels)
- Retrieve summaries (e.g., “how much did I spend this week?”)
- Recurring transactions support
- Improved AI accuracy and validation
- Basic rate limiting and webhook security

### Future (Long-term ideas)

- Financial insights and analytics
- Notifications and reminders (e.g., recurring expenses)
- Web dashboard (optional UI)
- Multi-user features (shared finances, teams)
- Integration with other platforms (banks, tools, etc.)

## Workflow & Process

- Development follows a **SCRUM-based approach**
- Work is organized using a **Kanban board in Miro**
- Weekly alignment meetings:
  - **Every Wednesday, 11:30 → 00:30**
- Continuous iteration based on discussion, testing, and validation

## Architectural Decisions

- **Architecture:** Modular Monolith with domain separation (scalable and maintainable)
- **Backend:** API-first approach focused on webhook-driven flows
- **Database:** PostgreSQL (Supabase) with RLS for data isolation
- **AI Integration:** Abstracted via providers to allow flexibility (Gemini, future providers)
- **Messaging Integration:** WhatsApp via Evolution API

## Trade-offs

- **WhatsApp-first** vs full UI:  
  Focused on validating core behavior before building interfaces

- **AI parsing** vs manual input structure:  
  Prioritized user convenience, accepting complexity in processing

- **Modular monolith** vs microservices:  
  Chosen for simplicity and faster iteration at early stage

- **Single-user financial tracking (MVP)** vs collaboration:  
  Multi-user features postponed for later validation

## Assumptions

- Users prefer interacting through familiar tools (e.g., WhatsApp)
- Reducing friction increases consistency in financial tracking
- AI-based input is acceptable even with some margin of error
- Fast iteration and validation are more important than feature completeness
- Security and data isolation must be enforced from the beginning
