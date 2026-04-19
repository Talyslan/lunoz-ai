# 🗄️🔐 Database & Security

## Database Overview

The system uses a **relational PostgreSQL database (Supabase)** to store structured financial and messaging data.

- **Database:** PostgreSQL (via Supabase)
- **Security:** Row Level Security (RLS) enabled
- **Goal:** Ensure data integrity, isolation per user, and scalability

The database is designed around the core domains: users, transactions, messages, and AI processing.

## Tables & Models

### Core Tables

| Table Name                | Purpose                                               |
| ------------------------- | ----------------------------------------------------- |
| tb_users                  | Stores user identity and metadata                     |
| tb_transactions           | Stores financial records (income/expense)             |
| tb_labels                 | Optional categorization of transactions               |
| tb_transaction_labels     | Many-to-many relation between transactions and labels |
| tb_recurring_transactions | Stores recurring financial rules                      |
| tb_messages               | Stores raw incoming messages (WhatsApp)               |
| tb_ai_parsed_data         | Stores structured data extracted by AI                |
| tb_logs                   | Stores system logs and events                         |

### Standard Fields (recommended)

Each table should include:

- `id` (Primary Key - UUID)
- `created_at`
- `updated_at`

Optional (depending on table):

- `user_id` (for multi-tenant isolation)
- Foreign keys where necessary

## Relationships

### One-to-Many

- `users → transactions`
- `users → messages`
- `transactions → ai_parsed_data`

### Many-to-Many

- `transactions ↔ labels` (via `tb_transaction_labels`)

> Relationships are designed to keep user data isolated and structured.

## Constraints

- Primary keys on all tables
- Foreign key constraints where needed
- Unique constraints (e.g., user identifiers)
- NOT NULL on required fields
- Indexes for frequently queried fields (e.g., `user_id`, `created_at`)

## Data Protection

- **RLS (Row Level Security):**
  - Ensures users can only access their own data
  - Enforced at database level (Supabase policies)

- **Encryption:**
  - Data encrypted in transit (HTTPS/TLS)
  - Managed encryption at rest (Supabase)

- **Secrets Management:**
  - API keys and credentials stored in environment variables
  - No sensitive data hardcoded

- **Backups:**
  - Supabase-managed backups (recommended to verify frequency)

## Security (Application Level)

- Input validation (schemas, e.g., Zod)
- Sanitization of incoming messages (especially from WhatsApp)
- Error handling without leaking internal details
- Logging of critical events (without exposing sensitive data)

## Protection Against Attacks

The system adopts a **defense-in-depth approach**, combining validation, isolation, and controlled exposure of critical endpoints.

- **Rate Limiting & Abuse Prevention:**
  - Apply rate limiting on public endpoints (especially webhooks) to prevent spam and brute-force attempts  
  - Use IP-based and/or token-based throttling  
  - Monitor unusual traffic patterns  

- **Webhook Security:**
  - Validate the origin of incoming requests (e.g., signature verification, API keys, or trusted sources)  
  - Reject requests without proper authentication or malformed payloads  
  - Ensure idempotency to avoid duplicated processing  

- **Input Validation & Sanitization:**
  - Validate all incoming data using schemas (e.g., Zod)  
  - Sanitize user input to prevent injection attacks  
  - Never trust external input (including WhatsApp messages)  

- **AI Output Safety:**
  - Treat AI responses as untrusted input  
  - Validate structure and expected fields before persisting  
  - Prevent malformed or unexpected data from corrupting the system  

- **Access Control & Data Isolation:**
  - Enforce strict user-based data access (`user_id`)  
  - Combine application-level checks with database-level RLS policies  
  - Ensure no cross-user data leakage under any circumstance  

- **Error Handling & Information Exposure:**
  - Do not expose internal errors, stack traces, or sensitive data in responses  
  - Use standardized error formats  
  - Log errors internally for debugging  

- **Logging & Monitoring:**
  - Track critical actions (webhook calls, AI processing, failures)  
  - Detect anomalies and potential abuse patterns  
  - Avoid logging sensitive financial or personal data  

- **Secrets & Configuration Security:**
  - Store API keys and credentials in environment variables  
  - Never expose secrets in code or logs  
  - Rotate keys when necessary  

## Notes

- The database is **user-centric (multi-tenant row-level)**
- Designed for **incremental evolution** (MVP → scalable product)
- Avoid over-modeling early; evolve schema based on real usage
