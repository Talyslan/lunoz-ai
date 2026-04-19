---
paths:
  - "**/*.ts"
---

# Coding Style Rules

## TypeScript Rules

### Core Principles

- **NEVER** use `any`
- **NEVER** use JavaScript files unless strictly necessary
- **ALWAYS** prefer `interface` over `type`, unless strictly necessary
- **ALWAYS** prefer named exports over default exports (default export only when strictly necessary)

## Functions

- **ALWAYS** use an object as a parameter when a function has more than 2 parameters
- **ALWAYS** prefer early returns
- **ALWAYS** avoid deep nesting
- **ALWAYS** prefer functional programming style (map, filter, reduce)
- **ALWAYS** name functions using verbs (e.g. `createUser`, `calculateTotal`)

## Naming Conventions

- **ALWAYS** use `kebab-case` for folder names
- **ALWAYS** use `camelCase` for variables and functions
- **ALWAYS** use `PascalCase` for classes and interfaces

## Zod Validation

- **ALWAYS** use Zod v4
- **ALWAYS** validate data using Zod whenever possible
- Prefer built-in validators instead of manual regex:
  - Example: `z.url()`, `z.date()`, `z.email()`
