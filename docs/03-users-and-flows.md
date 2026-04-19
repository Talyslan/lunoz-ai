# 🧑‍🤝‍🧑 Users & Flows

## User Types

This system is designed to support the following user types:

- **Primary User** – individual interacting via WhatsApp to track finances
- **Authenticated User** – user with stored financial data and history, putting manually in the database (in MVP)

## Personas

### Persona 1 – The Practical User

- **Profile:** Young adult or professional with income
- **Goals:** Track expenses quickly without extra effort
- **Pain Points:** Doesn’t maintain spreadsheets or apps consistently
- **Needs:** Fast, simple, no-friction interaction

### Persona 2 – The Busy Professional

- **Profile:** Freelancer or full-time worker with a busy routine
- **Goals:** Keep financial control without interrupting daily flow
- **Pain Points:** No time for complex tools or manual tracking
- **Needs:** Instant input, automation, minimal interaction

> Personas are intentionally limited to keep the product focused.

## Main User Flows

![Main User Flow](/public/docs/main-user-flow.jpg)

### Core Flow

1. User sends a message via WhatsApp (e.g., “spent 50 on food”)
2. System receives the message through webhook
3. System processes and interprets the content (AI + parsing)
4. System stores structured financial data
5. System sends confirmation back to the user

### Management Flow

1. User requests stored data (e.g., summary or list)
2. System retrieves relevant financial records
3. System formats and returns the response via WhatsApp

## Onboarding Flow (MVP)

1. User solicite use of Lunoz AI
2. Put the user in the database with yours informations
3. Ready to use

The onboarding is implicit and frictionless — no explicit signup flow.

## Diagrams & References

- User flow diagrams: _link to diagram_
- UX prototypes (Figma): _link to Figma file_
