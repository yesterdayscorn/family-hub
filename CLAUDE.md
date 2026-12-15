# Notes for Claude

- Concept phase: don't add app code until Jerry has signed off on the interface designs.
- Whenever a project guide changes (build plan, Project Wizard, Assembly Guide, Interface Concepts Wizard), commit its updated offline HTML copy to `docs/guides/` and update the version in `docs/guides/README.md`.
- When the enclosure CAD changes, put the new current files in `hardware/enclosure/portrait/` and update `hardware/README.md`. Git history keeps the old versions.
- Never commit real family data. Medication data stays on the Pi only, never in this repo, not even as sample data.
