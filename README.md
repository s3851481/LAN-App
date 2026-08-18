# Local Protocol

A lightweight web application for organising LAN nights. Players can join with
their name and the event password, confirm attendance, and vote for games. Game
availability changes with the number of attendees.

## Current prototype

- Player-name and shared event-password entry
- Attendance toggle and attendee count
- Multi-select game poll
- Minimum-player thresholds for games
- Responsive desktop and mobile interface
- Open Graph artwork for shared links

The current prototype keeps attendance and voting in the browser while the page
is open. Shared persistence, organiser controls, real user accounts, and Steam
sign-in are planned follow-up features.

## Requirements

- Node.js 22.13 or newer
- npm 10 or newer

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and use the demonstration password `lanparty`.

## Checks

```bash
npm run build
npm test
npm run lint
```

## Project structure

- `app/` — application UI, styles, layout, and metadata
- `public/` — static assets and link-preview artwork
- `db/` and `drizzle/` — reserved for the shared attendance/voting database
- `worker/` — Cloudflare-compatible application entry point
- `.openai/hosting.json` — Sites hosting configuration

## Roadmap

1. Store events, attendance, games, and votes in the shared database.
2. Add an organiser dashboard for event and game management.
3. Replace the demonstration password with production authentication.
4. Add Steam sign-in and game-library matching.

