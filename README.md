# Family Hub

**Family Hub OS**: the software for the Salois Family Hub, a self-hosted family dashboard that runs on a Raspberry Pi in a 3D-printed enclosure on the fridge (the "Fridge Hub").

> **Status: 0.1.0 "Alpha - Bloom".** The Bloom interface on the fridge and on phones, saving on the Pi. Run it with `pnpm start` (or `node apps/server/src/server.js`) and open http://localhost:8080. Install on the Pi with `bash pi/install.sh`.

## Layout

| Folder | What goes there |
| --- | --- |
| `apps/server` | Fastify API server (TypeScript, Node 22, SQLite) |
| `apps/web` | Touch kiosk and phone UI (Svelte 5 + Vite) |
| `packages/shared` | Types and Zod schemas shared by server and web |
| `hardware/` | Enclosure CAD source, printable STL/3MF files, wiring diagrams |
| `pi/` | Raspberry Pi setup: kiosk (cage + Chromium), systemd units, backups |
| `docs/` | Guides (build plan, Project Wizard, Assembly Guide), images, design references |

## Guides

Offline copies of the build plan, Project Wizard, Assembly Guide and Interface Concepts Wizard are in [`docs/guides/`](docs/guides/).

## Planned stack

- TypeScript, Node 22, pnpm workspaces
- Fastify + better-sqlite3, live updates over SSE
- Svelte 5 + Vite
- Zod, Vitest, Playwright
- Runs locally on the Pi; remote access through Tailscale. No cloud services for now.

## Privacy

Sensitive family data (for example medication records) stays on the Pi only. Never commit real family data, and keep sample data fake.

## Versioning

Semantic versioning. `0.x` while in development, `0.0.x` = functional tests, `0.1.0` = first alpha, planned stack in a later version, `1.0.0` = family-ready on the Pi.
