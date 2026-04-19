# Documentation Template

![Project Banner](/public/docs/banner.png)

Lunoz AI is a **WhatsApp-based financial assistant** that allows users to track and manage their finances through simple, natural messages.

Instead of using spreadsheets or complex apps, users can send messages like:

> “spent 50 on food”
> and have their data automatically processed, categorized, and stored.

## 📖 Summary

- [Objective](#-objective)
- [Features](#-features)
- [Why This Project Exists](#-why-this-project-exists)
- [Tech Stack](#️-tech-stack)
- [Project Architecture](#-project-architecture)
- [Running the Project Locally](#-running-the-project-locally)
- [Documentation](#-documentation)
- [License](#-license)
- [Contributors](#-contributors)

## 🎯 Objective

Lunoz AI aims to reduce friction in financial tracking by integrating it into the user’s natural communication flow.

- **Problem:** Users struggle to consistently track finances using apps or spreadsheets
- **Target:** Young adults and professionals with income
- **Outcome:** Fast, effortless financial tracking via WhatsApp

## 🚀 Features

- WhatsApp message processing (webhook-based)
- AI-powered financial parsing (natural language → structured data)
- Transaction creation (income / expense)
- Data persistence with user isolation
- Basic confirmation responses
- Logging and error handling

## 💡 Why This Project Exists

Most financial tools fail not because of missing features, but because they require effort and discipline.

Lunoz exists to solve this by:

- Removing friction from data input
- Using a familiar interface (WhatsApp)
- Making financial tracking part of the user’s daily flow

## 🛠️ Tech Stack

### Backend

- **Runtime:** Node.js + TypeScript
- **Framework:** Fastify
- **ORM:** Prisma
- **Database:** PostgreSQL (Supabase)
- **API:** REST (Webhook-based)
- **Testing:** Vitest

---

### Integrations

- **WhatsApp:** Evolution API
- **AI:** Gemini (abstracted provider)

---

### DevOps

- **CI/CD:** GitHub Actions
- **Deployment:** VPS with Docker
- **Monitoring:** Sentry

## 📂 Project Architecture

The project follows a **Modular Monolith with DDD principles**:

- `modules/` → domain-based features (finance, whatsapp, ai)
- `shared/` → reusable utilities and errors
- `infra/` → database, logging, external concerns
- `config/` → environment configuration

Each module may include:

- `domain/` → entities and interfaces
- `application/` → business logic (services/use-cases)
- `infra/` → implementations (repositories/providers)
- `presentation/` → routes and controllers

<!-- ## 💻 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/username/repository-name.git
cd repository-name
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
```

### 3. Configure environment variables

Check the env.example file and create your own .env file:

```bash
API_URL="YOUR_VALUE"
DATABASE_URL="YOUR_VALUE"
```

### 4. Run application

The application will be available at [http://localhost:3000/](http://localhost:3000/)

```bash
npm run dev
# or
pnpm dev
``` -->

## 📝 Documentation

Additional documentation can be found in the /docs folder, including:

- [01 - Pre Project - Brainstorm](/docs/00-pre-project.md)
- [01 - Project Overview](/docs/01-project-overview.md)
- [02 - Product & Scope](/docs/02-product-and-scope.md)
- [03 - Users & Flows](/docs/03-users-and-flows.md)
- [04 - Architecture & Tech](/docs/04-architeture-and-tech.md)
- [05 - Database & Security](/docs/05-database-and-security.md)
- [06 - Roadmap & Decisions](/docs/06-roadmap-and-decisions.md)

## 📜 License

This project is licensed under the MIT License.
See the LICENSE file for more details.

## 👥 Contributors

- Talyslan Canabarro – Developer
- Luis Fernandes – Product Owner

This template was created by [Talyslan Canabarro](https://github.com/Talyslan)

For contribution guidelines, please check the `CONTRIBUTING.md` file.
