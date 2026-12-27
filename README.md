# Family Hub

**Family Hub OS**: the software for the Salois Family Hub, a self-hosted family dashboard that runs on a Raspberry Pi in a 3D-printed enclosure on the fridge (the "Fridge Hub").

> **Status: 0.1.2 "Alpha - Bloom".** The Bloom interface on the fridge and on phones, saving on the Pi. Run it with `pnpm start` (or `node apps/server/src/server.js`) and open http://localhost:8080. Install on the Pi with `bash pi/install.sh`.

![The finished Fridge Hub](docs/build-guide/images/render-front.jpg)

**Want to build one? Follow the [build guide](docs/build-guide/README.md).** It has the parts list, the printing, wiring, assembly and software steps, and the interface designs.

## Layout

| Folder | What goes there |
| --- | --- |
| `apps/server` | The hub server (Node 22, no dependencies, saves to a JSON file) |
| `apps/web` | Touch kiosk and phone app (plain JavaScript) |
| `packages/shared` | Placeholder for the planned stack |
| `hardware/` | Enclosure CAD source, printable STL/3MF files, wiring diagrams |
| `pi/` | Raspberry Pi setup: kiosk (cage + Chromium), systemd units, backups |
| `docs/` | [Build guide](docs/build-guide/README.md), older planning guides, design references |

## Guides

Offline copies of the build guide, build plan, Project Wizard, Assembly Guide and Interface Concepts Wizard are in [`docs/guides/`](docs/guides/).

## Planned stack (later version)

- TypeScript, Node 22, pnpm workspaces
- Fastify + better-sqlite3, live updates over SSE
- Svelte 5 + Vite
- Zod, Vitest, Playwright
- Runs locally on the Pi; remote access through Tailscale. No cloud services for now.

## Privacy

Sensitive family data (for example medication records) stays on the Pi only. Never commit real family data, and keep sample data fake.

## Versioning

Semantic versioning. `0.x` while in development, `0.0.x` = functional tests, `0.1.0` = first alpha, planned stack in a later version, `1.0.0` = family-ready on the Pi.
