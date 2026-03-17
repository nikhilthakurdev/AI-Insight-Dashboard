# AI-Insight: Architectural Dashboard – Simple Guide

This is the document I wish I always had when cloning someone else’s side project: a short explanation of **what this app does** and **how to get it running** without guessing.

---

## 1. What this project is

"AI-Insight" is a demo application that shows how a modern web dashboard can use AI to understand documents.

You can think of it as three main parts working together:

1. **The Dashboard (Frontend)**
   - Built with **Angular** (version 21).
   - Runs in your browser on `http://localhost:4200`.
   - Shows a **grid-style dashboard** where each tile ("widget") can show things like:
     - A summary of a document.
     - A list of action items / risks found in that document.
   - Uses **Signals** (a newer Angular feature) to keep the screen updated when data changes.
   - Uses **Tailwind CSS** and **SCSS** for styling, so it looks modern and clean.

2. **The API (Backend)**
   - Built with **NestJS**, which is a server framework on top of Node.js.
   - Runs on `http://localhost:3000`.
   - Provides safe HTTP endpoints for AI-related work, for example:
     - `POST /api/ai/summarize` – returns a structured summary for a piece of text.
     - `POST /api/ai/action-items` – returns a list of action items / risks.
   - Right now, these endpoints return **mocked data** (fake but realistic JSON), so the whole app works even without real AI keys.
   - Later, you can plug in **OpenAI**, **Groq**, or another LLM provider here.

3. **Shared Building Blocks (Libraries)**
   - **`shared-ui`**
     - A place to put shared, reusable Angular components for the UI.
     - Designed to be used with Storybook later (for a proper component library).
   - **`ai-utils`**
     - Contains the TypeScript types, prompt helpers, and mock AI responses.
     - Defines things like:
       - What a **document summary** looks like in JSON.
       - What an **action item** looks like (description, risk level, etc.).
       - The overall JSON wrapper `AiJsonResponse<T>` the frontend expects.
     - This is where you would later swap mock logic with real LLM calls.

---

## 2. How the pieces talk to each other

1. The **Angular dashboard** runs in the browser.
2. When it needs AI data (for example, a summary), it calls the **NestJS API**.
3. The **NestJS API** uses `ai-utils` to:
   - Build the right prompts.
   - Return a clean JSON shape that the frontend can easily understand.
4. The Angular app uses **Signals** to store that JSON data and update the UI tiles.

At the moment, the API returns **mock data**, but the wiring and architecture are set up exactly as they would be for real AI calls.

---

## 3. What you need installed

To run this project locally, you need:

- **Node.js** (version 20 or 22 recommended).
- **npm** (comes with Node.js).
- **Git** (optional, but useful if you pulled this from GitHub).

You do **not** need Docker or a database for this demo.

---

## 4. First-time setup (do this once)

1. Open a terminal in the project root folder:

   ```bash
   cd "AI Insight Dashboard"
   ```

2. Install all dependencies:

   ```bash
   npm install
   ```

   This may take a few minutes the first time.

---

## 5. Running the backend (NestJS API)

1. In a terminal at the project root, run:

   ```bash
   npx nx serve api-node
   ```

2. You should see output that ends with something similar to:

   ```text
   Application is running on: http://localhost:3000/api
   ```

3. Test that it works (optional but recommended):

   - Using a tool like Postman, Thunder Client, or curl, call:

     ```bash
     curl -X POST http://localhost:3000/api/ai/summarize \
       -H "Content-Type: application/json" \
       -d '{"content":"This is a sample financial report."}'
     ```

   - You should receive a JSON response with a `summary` and `bullets`.

At this stage, the server is returning **mocked AI responses**, which is fine for local development and your portfolio demo.

---

## 6. Running the frontend (Angular dashboard)

1. Open **another** terminal window (keep the API running in the first one).

2. From the project root, run:

   ```bash
   npx nx serve client-angular
   ```

3. When the build finishes, open your browser and go to:

   ```text
   http://localhost:4200
   ```

4. You should see the **AI-Insight Dashboard** with a dark background and grid-style tiles.

   - Tiles currently show placeholder text explaining that Signals will bind AI data.
   - As you hook up the Angular service to the real API endpoints, these tiles will display live summaries and action items.

If the page loads without errors, the app is running successfully.

---

## 7. Basic troubleshooting

If something goes wrong, here are simple checks you can do:

1. **`npm install` failed**
   - Make sure you have a recent version of Node (20+).
   - Delete the `node_modules` folder and run `npm install` again.

2. **`npx nx serve api-node` fails**
   - Try building first:

     ```bash
     npx nx build api-node --configuration=development
     ```

   - If that works, try `npx nx serve api-node` again.

3. **`npx nx serve client-angular` fails**
   - Try building first:

     ```bash
     npx nx build client-angular --configuration=development
     ```

   - If you see TypeScript or Angular errors, read the message – it will usually point to a specific file and line.

4. **The browser shows a blank page**
   - Open the browser developer console (F12 → "Console").
   - Check for red error messages and confirm the Angular dev server (`nx serve client-angular`) is still running without crashing.

---

## 8. Where the interesting code lives

If you want to show this project during an interview or to a colleague, these are the key folders to point at:

- Frontend (Angular app):
  - [apps/client-angular/src/app/dashboard](../apps/client-angular/src/app/dashboard)
- Backend (NestJS API with AI endpoints):
  - [apps/api-node/src/app/ai](../apps/api-node/src/app/ai)
- Shared AI helpers and types:
  - [ai-utils/src/lib](../ai-utils/src/lib)

These parts together tell the story of: **Angular Signals + modular dashboard + AI-aware backend with clean JSON contracts.**

---

## 9. Next steps (optional, for future you)

Once everything runs with the mock data, you can extend the project by:

- Plugging in a real LLM provider (OpenAI, Groq, etc.) inside the NestJS `AiService`.
- Adding file upload (for PDFs) and connecting that into the summarization endpoint.
- Growing the `shared-ui` library and wiring up Storybook for a proper design system.

For now, this guide should give you everything you need to **run the app end-to-end** and explain its architecture in simple terms.
