import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import compression from "compression";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import connectDB from "./db/connection.js";

import UsersRouter from "./routes/users.js";
import ProductsRouter from "./routes/products.js";
import UploadRouter from "./routes/uploads.js";
import AuthRouter from "./routes/auth.js";
import RatingsRouter from './routes/ratings.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        "style-src": ["'self'", "'unsafe-inline'"],
        "frame-src": [
          "'self'",
          "https://www.google.com",
          "https://maps.google.com",
        ],
        "img-src": ["'self'", "data:", "https://res.cloudinary.com"],
      },
    },
  }),
);
app.use(compression());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.set("trust proxy", 1);

// API routes
app.use("/api/users", UsersRouter);
app.use("/api/products", ProductsRouter);
app.use("/api/uploads", UploadRouter);
app.use("/api/auth", AuthRouter);
app.use('/api/ratings', RatingsRouter);

// Frontend
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.join(__dirname, "../client/dist");

// Hashed build files never change: let browsers keep them.
app.use(
  "/assets",
  express.static(path.join(frontendPath, "assets"), {
    immutable: true,
    maxAge: "1y",
  }),
);
// Fonts, icons, robots.txt, sitemap.xml… Pages are handled below.
app.use(express.static(frontendPath, { index: false, redirect: false }));

// Pages. The build writes one HTML file per page and language
// (dist/about/index.html, dist/en/about/index.html, …) with that page's
// title, description and hreflang links already in the <head>
// (client/scripts/prerender.js); the app takes over in the browser.
app.get("/{*splat}", (req, res) => {
  const urlPath = req.path;
  const queryStart = req.originalUrl.indexOf("?");
  const query = queryStart === -1 ? "" : req.originalUrl.slice(queryStart);

  // one address per page: no trailing or doubled slashes, and Georgian lives
  // at the root (/ka/about -> /about)
  let canonical = `/${urlPath.split("/").filter(Boolean).join("/")}`;
  if (canonical === "/ka" || canonical.startsWith("/ka/")) {
    canonical = canonical.slice(3) || "/";
  }
  if (canonical !== urlPath) {
    return res.redirect(301, canonical + query);
  }

  const page = path.join(frontendPath, urlPath, "index.html");
  if (page.startsWith(frontendPath + path.sep) && fs.existsSync(page)) {
    return res.sendFile(page);
  }

  // unknown address: a real 404, the app shows its "page not found" view
  const notFound = path.join(frontendPath, "404.html");
  if (fs.existsSync(notFound)) {
    return res.status(404).sendFile(notFound);
  }
  return res.sendFile(path.join(frontendPath, "index.html"));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

// Start server
const startServer = async () => {
  await connectDB(process.env.CONNECTION_STRING);

  app.listen(PORT, () => {
    console.log("server has started");
  });
};

startServer();
