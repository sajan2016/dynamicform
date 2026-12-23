# Dynamic Issue Form

Client-only Dynamic Issue Form portfolio demo. Issue state lives in Jotai. Forms are rendered from Data Driven Forms schemas with the Material UI mapper.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run prod
npm run lint
```

The app is served under `/dynamicform/`. Local dev is `http://localhost:5173/dynamicform/`. Production (`npm run prod`) listens on port `3001`.

## Current status

Initial project structure only. Create, edit, move, and delete actions are not implemented yet.

## Stack

- React + TypeScript + Vite
- Jotai
- Material UI 5 with theming
- Data Driven Forms + MUI mapper

No API, database, or `localStorage`.
