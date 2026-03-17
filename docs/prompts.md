# Prompt Strategy

This project is designed to showcase deliberate, production-minded prompt engineering.

## Roles & System Prompts

- Summarization uses a system role of **Senior Financial Auditor** focused on municipal and long-term planning.
- Action item extraction uses a role of **Senior Financial Auditor and risk analyst**.

## Few-Shot Examples

- The action item endpoint accepts an optional `examplesJson` field that can contain curated examples.
- These examples are written in the same JSON schema consumed by the Angular Signals state.

## JSON Contracts

- All AI responses are wrapped in a generic `AiJsonResponse<T>` envelope.
- The frontend only consumes typed JSON, avoiding brittle free-form parsing.

Refer to the `ai-utils` library for the concrete types and helper functions.
