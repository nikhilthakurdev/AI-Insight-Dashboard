# AI-Insight: Architectural Dashboard

This is a small side project where I explore how to build a clean, AI‑aware dashboard using tools I already use at work: Angular, NestJS and a bit of prompt engineering.

I use it as a playground for:

- Building a modular dashboard with Angular Signals instead of a heavy state library.
- Experimenting with how a backend should expose AI features (simple, typed JSON instead of "chat logs").
- Documenting the architecture in a way that I could show to another engineer or a hiring manager.

## What’s inside

- **Frontend** – Angular 21 app in [apps/client-angular](apps/client-angular)
  - Uses **Signals** for local state.
  - Dashboard layout is built with `angular-gridster2` so widgets can move around.
  - Tailwind CSS + SCSS for a dark, simple UI.
- **Backend** – NestJS API in [apps/api-node](apps/api-node)
  - Endpoints like `/api/ai/summarize` and `/api/ai/action-items`.
  - Currently returns mocked JSON so the UI works without any real API keys.
- **Shared libraries**
  - [shared-ui](shared-ui) – place for small shared components as the app grows.
  - [ai-utils](ai-utils) – shared types, prompt helpers, and mock AI responses.

## A quick note on Signals vs RxJS

For this project I wanted to keep the mental model simple:

- Signals are used for UI state like the current widgets, summaries and action items.
- RxJS would still be my choice for streaming data or more complex async flows, but I don’t need that here yet.

## AI behaviour (for now)

The "AI" in this repo is intentionally simple:

- The backend builds prompts that talk to the model as a *senior financial auditor*.
- All responses are expected to follow a strict JSON shape (`AiJsonResponse<T>`), which keeps the Angular side type‑safe.
- At the moment, the responses are mocked so that the UI and architecture can be tested without burning tokens.

If I plug in OpenAI, Groq or another provider later, it will happen inside the `ai-utils` helpers and the NestJS `AiService`.

## Running the project

```bash
# Install dependencies
npm install

# In one terminal: start the API
npx nx serve api-node

# In another terminal: start the client
npx nx serve client-angular
```

The client runs on `http://localhost:4200` and the API on `http://localhost:3000/api`.

For a more detailed walkthrough, see [docs/architecture-and-running-guide.md](docs/architecture-and-running-guide.md).
