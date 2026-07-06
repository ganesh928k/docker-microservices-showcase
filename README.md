# 🚀 Modern Microservices Showcase

A production-ready, 5-container microservices architecture built with Docker Compose. This project demonstrates best practices in containerization, including multi-stage builds, network isolation, reverse proxies, and health checks.

## 🏗️ Architecture

```mermaid
graph TD
    Client[Browser / Client] -->|Port 80| Gateway[Nginx Gateway]
    
    Gateway -->|/api/*| Backend[Node.js API]
    Gateway -->|/*| Frontend[React Frontend]
    
    Backend -->|Port 5432| DB[(PostgreSQL)]
    Backend -->|Port 6379| Cache[(Redis)]
```

## 🛠️ Technology Stack

- **Gateway:** Nginx (Alpine) acting as a reverse proxy.
- **Frontend:** React (Vite) built via a multi-stage Dockerfile and served by Nginx.
- **Backend:** Node.js (Express) API.
- **Database:** PostgreSQL.
- **Cache:** Redis.

## ✨ Key Features & Best Practices Demonstrated

- **Multi-Stage Builds:** The frontend uses Node.js to compile the React code, but only ships the compiled static files into a tiny Nginx image, drastically reducing the attack surface and image size.
- **Strict Network Isolation:** Only the Nginx Gateway exposes a port (`80`) to the host machine. The backend, database, and cache reside on an internal Docker bridge network (`app_net`) and cannot be accessed directly from the outside.
- **Container Health Checks:** Services are configured with Docker `HEALTHCHECK` instructions. The orchestrator (`docker-compose.yml`) uses `depends_on: condition: service_healthy` to ensure containers start in the exact correct order (e.g., Backend waits for Postgres to be fully ready, not just started).
- **Security & Caching:** Implements `.dockerignore` to prevent leaking local files (`.env`, `node_modules`). The Node.js backend runs as a non-root user (`USER node`) and leverages Docker layer caching by separating `package.json` copying from source code copying.

## 🚀 How to Run

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/docker-microservices-showcase.git
cd docker-microservices-showcase
```

2. Start the cluster:
```bash
docker compose up -d --build
```

3. Verify containers are healthy:
```bash
docker compose ps
```

4. Access the application:
- Frontend UI: `http://localhost/`
- Backend API Stats: `http://localhost/api/stats`

## 🧹 Cleanup

To stop and remove all containers, networks, and volumes associated with this project:

```bash
docker compose down -v
```
