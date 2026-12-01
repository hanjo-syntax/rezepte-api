# Rezepte

Das Repository enthält das Express-Backend in `backend/` und das React-Frontend in `frontend/`.

## Start mit Docker

Docker Desktop starten und im Projektverzeichnis eine `.env` auf Basis von `.env.example` anlegen. Anschließend:

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- API und Healthcheck: http://localhost:3000/health
- PostgreSQL vom Host: Port 5433

Das Frontend fragt `/api/recipes` auf derselben Origin ab. Der Vite-Entwicklungsserver entfernt `/api` und leitet die Anfrage im Docker-Netz an `api:3000/recipes` weiter. Der Proxy ist für die Entwicklung gedacht.

Beim ersten Start eines leeren Datenbankvolumes werden `db-init/01-tables.sql` und danach `02-seed.sql` ausgeführt. Ein vorhandenes Volume bleibt bei normalen Neustarts erhalten und wird nicht erneut initialisiert. `docker compose down -v` löscht das Volume und damit seine Daten.

## Entwicklung

Für das Backend im Verzeichnis `backend/` `npm install` und `npm run dev` ausführen. Die Umgebungsvariablen müssen dabei verfügbar sein (z. B. über eine lokale `backend/.env`, basierend auf der Root-`.env.example`). Für das Frontend gelten im Verzeichnis `frontend/` `npm install` und `npm run dev`; der konfigurierte Proxy-Zielname `api` ist innerhalb des Compose-Netzes erreichbar.

Die Bruno-Collection liegt unter `docs/bruno-collection`. Die API-Endpunkte umfassen `/health`, `/recipes` und `/recipe/:id`.

Für ein bestehendes Vercel-Backend-Projekt muss das Root Directory auf `backend` gesetzt werden; dort liegen weiterhin der Serverless-Einstieg und die Vercel-Konfiguration.
