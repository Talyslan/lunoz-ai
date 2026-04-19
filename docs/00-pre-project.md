# 🧠 Pre-Project · Brainstorm & Organization

## 1. Raw idea

The idea emerged from conversations with my friend Luis Fernandes, who was connected to people looking for an easier way to manage their finances. What became clear is that the problem isn’t the lack of tools, but the friction in using them consistently. I recognized this as a broader pattern, including in myself, where the intention to track finances exists, but the effort required breaks the habit.

## 2. Problem / Pain

People don’t fail to manage finances because of missing tools, but because capturing information is not part of their natural flow. In everyday moments, after spending or receiving money, the effort to open apps, structure data, or maintain spreadsheets creates friction, leading to inconsistency or abandonment. Current solutions demand discipline instead of adapting to behavior, which is why they are often ignored or underused.

## 3. Target user

Young adults and adults who have income and want better financial control.

## 4. Assumptions (hypotheses)

I believe users currently manage finances manually using spreadsheets, notebooks, or simple tools (not validated)
I believe this problem is frequent among people interested in organizing their finances (not validated)
I believe users would adopt a WhatsApp-based solution (not validated)
I believe users would be willing to pay for convenience (not validated)

## 5. Value proposition

Complete the sentence:

> For young adults and adults with income who struggle with managing finances in a simple and consistent way,
> this product helps track and organize financial data quickly through WhatsApp,
> without the friction of spreadsheets, apps, or manual tracking.

## 6. MVP (minimum of the minimum)

- What is **one core action**?
  - User sends a message describing an expense or income via WhatsApp
- What is **one immediate value return**?
  - The system processes the message and stores it in a structured way, returning a confirmation

❌ Out of scope for the MVP:

- Advanced dashboards
- Complex automations
- Multiple integrations
- Deep customization

If you can remove it and still validate, remove it.

## 7. User flow (high level)

1. User starts from WhatsApp
2. Sends a message describing a financial action
3. The system processes and interprets the message
4. The system stores the data and returns a confirmation
5. User leaves with their financial record saved without extra effort
6. No screens yet — logic only.

## 8. No-code validation

- How can this be validated **before** coding?
  - Talk to real users about the idea
  - Simulate the experience manually (you act as the system)
  - Create a simple form or landing page
  - Collect interest via messages or sign-ups

- What would be a clear signal of interest?
  - Users consistently use it
  - Users ask for more features
    - Users naturally adopt it in their routin

- What would prove this idea is weak?
  - Users don’t use it repeatedly
  - Users prefer existing tools
  - Low engagement after initial curiosity

## 9. Technical goal (as a developer)

This project exists to:

- Learn WhatsApp integration
- Practice backend architecture and system design
- Build a scalable and modular API
- Integrate AI for message processing
- Improve debugging, logging, and observability

## 10. Success criteria

- Users actively using the system via WhatsApp
- Recurrent usage (not just testing once)
- Users reporting real value from it
- Ability to track and retrieve financial data reliably

## 11. Risks and observations

- Risk of overengineering too early
- Assumptions about user behavior may be wrong
- Dependency on WhatsApp APIs and external services
- AI interpretation may fail or be inconsistent
- Users may not see enough value to switch from current tools
