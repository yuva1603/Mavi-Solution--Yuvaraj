# Monitronix — Real-Time Monitoring Portal

A full-stack monitoring and incident-management platform built as a technical assessment. A public marketing site (services, blog, contact) leads into a secure portal where operators track incidents in real time, manage clients and pull SLA reports.

## Portal modules

| Module | What it does |
|--------|--------------|
| Dashboard | Live stats and charts (Recharts) |
| Incidents | Raise and update incidents; every change is pushed to open screens over STOMP WebSockets (`/topic/incidents/...`) |
| Alerts | Severity view (e.g. CRITICAL) with acknowledgement |
| Clients | Client CRUD (admin) |
| Reports | SLA compliance report |

## API

| Area | Endpoints |
|------|-----------|
| Auth | `POST /login` (JWT) |
| Portal | `GET /dashboard/stats`, `GET/POST /incidents`, `GET/PATCH /incidents/{id}`, `GET /reports/sla` |
| Admin | `GET/POST /clients`, `PUT/DELETE /clients/{id}` |
| Public | `GET /services`, `GET /blog`, `GET /blog/{slug}`, `POST /contact` |

## Tech stack

**Backend:** Java 17 · Spring Boot 3.2 · Spring Security (JWT) · Spring Data JPA · Validation · Mail · MySQL · STOMP WebSockets
**Frontend:** Next.js · TypeScript · Tailwind CSS · Radix UI · Recharts · STOMP.js / SockJS · Framer Motion

## Run locally

### 1. Database

MySQL 8 on `localhost:3306`. The schema `monitronix_db` is created automatically. `monitronix_setup.sql` has optional seed data.

### 2. Backend

Set your DB user and password in `monitronix-backend/src/main/resources/application.properties`, then run:

```bash
cd monitronix-backend
./mvnw spring-boot:run        # http://localhost:8080
```

### 3. Frontend

```bash
cd monitronix-frontend
npm install
npm run dev                   # http://localhost:3000
```

Open `http://localhost:3000/portal/login`.

## Structure

```
monitronix-backend/   controller · service · repository · entity · dto · security · config
monitronix-frontend/  app/portal/{dashboard,alerts,incidents,clients,reports,login}
                      components/{marketing,shared}
```
