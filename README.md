# Zenith — AI Career Operating System

Phase 1 MVP. A single-file React app (no Tailwind setup needed — it injects its own CSS).

## Run it

You need [Node.js](https://nodejs.org) (LTS) installed. Then, in this folder:

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## What's inside

- `src/Zenith.jsx` — the entire app (all 7 sections)
- `src/main.jsx` — mounts the app
- `index.html` — entry point

## Notes

- State is in-memory, so a refresh resets edits. Persistence needs a backend (Supabase, per the PRD).
- The Job Match "fetch" is a simulation over a built-in pool. Live job data belongs on a backend via official job-search APIs.
- Only external dependency is `lucide-react` (icons).
