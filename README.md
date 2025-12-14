# DevOps TaskBoard (Demo)

Aplicación web simple (HTML/CSS/JS + Node/Express + SQLite) con pipeline CI/CD, Docker y monitoreo básico.

## Ejecutar con Docker (recomendado)
```bash
docker compose up -d --build
```

- App: http://localhost:3000
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001 (user/pass por defecto: admin/admin)
- Loki: http://localhost:3100
- Alertmanager: http://localhost:9093

## Ejecutar sin Docker (opcional)
```bash
cd backend
npm install
npm start
```

## Pruebas y lint
```bash
cd backend
npm install
npm test
npm run lint
```

## Endpoints
- `GET /health`
- `GET /metrics`
- `GET /api/tasks`
- `POST /api/tasks` body: `{ "title": "..." }`
- `PATCH /api/tasks/:id/toggle`
