# Notes for Claude

- Jerry chose Bloom and asked for coding to start (Dec 15). 0.0.1 "Functional Test - Bloom" is a zero-dependency Node server (`apps/server`) and a plain JS web app (`apps/web/public`). Jerry released that code as 0.1.0 "Alpha" on Dec 22. The planned stack (TypeScript, Fastify, SQLite, Svelte) comes in a later version.
- Family photos and the Pi's saved data (`~/familyhub/`) never go in this repo.
- Whenever a project guide changes (build plan, Project Wizard, Assembly Guide, Interface Concepts Wizard), commit its updated offline HTML copy to `docs/guides/` and update the version in `docs/guides/README.md`.
- When the enclosure CAD changes, put the new current files in `hardware/enclosure/portrait/` and update `hardware/README.md`. Git history keeps the old versions.
- Never commit real family data. Medication data stays on the Pi only, never in this repo, not even as sample data.
- Every update or feature must work on both the phone version and the fridge (Pi) version (Jerry, Dec 21). Test both sizes before merging: 800x1280 for the fridge and an iPhone size for the phone.
