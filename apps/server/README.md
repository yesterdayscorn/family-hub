# apps/server

Family Hub OS server, 0.1.2 "Alpha - Bloom".

Plain Node 22, no dependencies and no build step, so it runs on the Pi 3 B+ as is:

```bash
DATA_DIR=/tmp/fh node apps/server/src/server.js   # http://localhost:8080
```

- `src/store.js`: saves everything in one JSON file (`hub.json`), written safely (temp file + rename), with a daily backup.
- `src/server.js`: the API (`/api/state`, `/api/c/:collection`, `/api/settings`, `/api/weather`, `/api/photos`, `/api/live` for live updates), the photos and the web app.
- `src/scanner.js`: reads the barcode scanner (`/dev/ttyACM0`, found and reopened by itself) and names products with Open Food Facts. Only the barcode is sent. A lookup gives up after 5 seconds. Names are kept in `hub.json`, so each product is looked up once.

Settings by environment: `PORT`, `DATA_DIR`, `WEB_DIR`, `PHOTO_DIRS` (colon-separated; the first folder with pictures wins, duplicates are skipped). For tests: `SCANNER_DEVICE`, `PRODUCT_LOOKUP_URL`.

A later version moves to the planned stack (TypeScript, Fastify, SQLite).
