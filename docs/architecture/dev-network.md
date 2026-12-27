# Development browser hosts

Docker development can serve the SPA on localhost and on one explicitly configured LAN address at the same time. The root Compose `DEV_HOST` value is the only LAN setting.

## Daily URLs

- Mac-only work: [http://localhost:5173](http://localhost:5173)
- Loopback alias: [http://127.0.0.1:5173](http://127.0.0.1:5173)
- LAN device: `http://<DEV_HOST>:5173`

When the SPA is opened on an authorized host, the API, CSRF cookie, Reverb socket, and HMR client use that same host. Unexpected browser hosts are not used to build credentialed API destinations.

## Changing Wi-Fi networks

1. Edit only `DEV_HOST` in the workspace root `.env`.
2. Recreate the application services so Compose re-interpolates environment variables:

```bash
docker compose up -d --no-deps --force-recreate frontend backend queue reverb
```

`docker compose restart` does not reload those values. Do not edit `backend/.env` or `frontend/.env` for LAN changes.

A stale `DEV_HOST` does not block localhost work. LAN access needs the current address.

## Device diagrams and IndexedDB

IndexedDB is origin-scoped. Diagrams saved at `http://192.168.x.x:5173` are not visible at `http://localhost:5173`, and the reverse is also true. Continue using the origin that already holds the Device diagrams, or move them with the existing diagram backup/export and import workflow. Online diagrams stay on the Laravel API.

## Email links

Docker development password-reset, verification, and invitation links use `http://localhost:5173`. Open Mailpit at [http://127.0.0.1:8025](http://127.0.0.1:8025).
