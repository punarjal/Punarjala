import express from "express";
import compression from "compression";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sendContactEmail } from "../api/contact.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, "../client/dist");

const sanitizeText = (value) =>
  String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 1000);

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Security headers
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:"],
          connectSrc: ["'self'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );

  // Gzip/Deflate compression for fast loading
  app.use(compression({ threshold: 1024 }));

  // General rate limiting to protect against traffic spikes
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  app.use(express.json({ limit: "16kb" }));

  // Health check endpoint for external load balancers
  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      workerPid: process.pid,
      uptimeSeconds: Math.round(process.uptime()),
    });
  });

  // Strict rate limit for stateless contact endpoint
  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many inquiries sent. Please try again later." },
  });

  // Stateless inquiry endpoint (no database connectivity)
  app.post("/api/contact", contactLimiter, async (req, res) => {
    const name = sanitizeText(req.body?.name);
    const phone = sanitizeText(req.body?.phone);
    const email = sanitizeText(req.body?.email);
    const solution = sanitizeText(req.body?.solution || "General");
    const message = sanitizeText(req.body?.message);

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ error: "All required fields must be provided." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    try {
      await sendContactEmail({ name, phone, email, solution, message });
      return res.status(200).json({
        ok: true,
        message: "Thank you! Your inquiry has been sent to our team.",
      });
    } catch (err) {
      console.error(`[SMTP Error] worker=${process.pid}`, err.message);
      return res.status(503).json({
        error: "Email service is unavailable right now. Please use your email client.",
      });
    }
  });

  // Serve hashed Vite assets with immutable long-term caching
  app.use(
    "/assets",
    express.static(path.join(DIST_DIR, "assets"), {
      maxAge: "1y",
      immutable: true,
    })
  );

  // Serve remaining static files
  app.use(
    express.static(DIST_DIR, {
      maxAge: "1h",
      index: false,
    })
  );

  // SPA fallback with no-cache on index.html
  app.get("*", (_req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });

  return app;
}

export function startServer(port = process.env.PORT || 3000) {
  const app = createApp();
  const server = app.listen(port, () => {
    console.log(`Punarjala worker ${process.pid} listening on http://localhost:${port}`);
  });
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use. Stop the existing process or set PORT=<number>.`);
      process.exit(1);
    }
    throw err;
  });
  return server;
}

// Run directly when invoked via `node index.js`
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  startServer();
}
