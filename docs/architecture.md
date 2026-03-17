# AI-Insight: Architectural Dashboard

This document gives a high-level view of the technical architecture.

## Frontend (Angular)

- Angular 21 standalone app using Signals for state.
- Tailwind CSS + SCSS for styling.
- Modular dashboard built with `angular-gridster2`.

## Backend (NestJS API)

- NestJS app exposing `/api/ai/summarize` and `/api/ai/action-items`.
- Uses the shared `ai-utils` library for prompt construction and JSON schemas.

## Shared Libraries

- `shared-ui`: place for reusable, accessible UI components (Storybook-ready).
- `ai-utils`: prompt templates, DTOs, and mock JSON-mode responses.

## AI Strategy (Overview)

- System prompting: Roles like "Senior Financial Auditor" to guide behavior.
- Few-shot prompting: Optional examples passed as JSON to stabilize output.
- JSON mode: All AI endpoints expected to return strict JSON envelopes.
