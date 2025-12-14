const express = require("express");
const path = require("path");
const tasks = require("./routes/tasks");
const { client, metricsMiddleware } = require("./metrics");

const app = express();

app.use(express.json());
app.use(metricsMiddleware);

// API
app.use("/api/tasks", tasks);

// Health
app.get("/health", (_req, res) => res.json({ ok: true }));

// Prometheus metrics
app.get("/metrics", async (_req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

// Frontend static
app.use(express.static(path.join(__dirname, "..", "..", "frontend")));

module.exports = app;
