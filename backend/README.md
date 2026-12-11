# Kryvon Rust Backend (`kryvon-server`)

High-performance, memory-safe **Rust (Axum + Tokio)** backend built for **On-Premises plant servers** as well as **AWS, Microsoft Azure, and Google Cloud (GCP)** deployments.

## API Endpoints
- `GET /api/health` — Server health, runtime, and supported deployment targets
- `GET /api/ehs-modules` — Kryvon On-Prem EHS Safety Suite module catalog
- `POST /api/inquiries` — Persists Free Plant Audit & On-Prem EHS Demo inquiries to `data/inquiries.json`
- `POST /api/cookie-consent` — Logs user cookie preferences to `data/consent_log.json` and issues a `Set-Cookie` header
- `GET /api/news` — Lists custom briefings published from the Admin Portal (`data/custom_news.json`)
- `POST /api/admin/login` & `POST /api/admin/logout` & `GET /api/admin/me` — Admin session authentication (`HttpOnly` cookie; configure via `KRYVON_ADMIN_USER` and `KRYVON_ADMIN_PASS` env vars, defaults: `admin@kryvon.in` / `Kryvon@2026`)
- `GET /api/admin/inquiries`, `GET /api/admin/consents`, `POST /api/admin/news`, `DELETE /api/admin/news/:id` — Protected Admin Dashboard APIs
- `/*` — Serves the static Kryvon website (`index.html`, `services.html`, `clients.html`, `news.html`, `article.html`, `about.html`, `contact.html`, `admin.html`, `privacy-policy.html`, `assets/*`)

## Run Locally (Windows / Linux)
1. Install Rust via `winget install Rustlang.Rustup` (or https://rustup.rs).
2. Run from the `backend/` folder:
   ```powershell
   cd backend
   cargo run --release
   ```
3. Open `http://localhost:8080`.

## Run with Docker (On-Premises Server)
From the project root (`kryvon/`):
```bash
docker build -f backend/Dockerfile -t kryvon-web .
docker run -d -p 8080:8080 -v kryvon_data:/app/data --name kryvon-web kryvon-web
```
