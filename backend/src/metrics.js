const client = require("prom-client");

// Default process metrics (CPU, memory, GC, etc.)
client.collectDefaultMetrics();

const httpRequestDurationMs = new client.Histogram({
  name: "http_request_duration_ms",
  help: "Duration of HTTP requests in ms",
  labelNames: ["method", "route", "status"],
  buckets: [10, 50, 100, 200, 500, 1000, 2000],
});

function metricsMiddleware(req, res, next) {
  const end = httpRequestDurationMs.startTimer();
  res.on("finish", () => {
    const route = req.route?.path || req.path || "unknown";
    end({ method: req.method, route, status: String(res.statusCode) });
  });
  next();
}

module.exports = { client, metricsMiddleware };
