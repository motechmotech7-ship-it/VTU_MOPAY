import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import hpp from "hpp";

import authRoutes from "./routes/authRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import airtimeRoutes from "./routes/airtimeRoutes.js";
import dataRoutes from "./routes/dataRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Trust the first proxy hop (Render/Railway/Nginx etc.) so req.ip and the
// rate limiters below see the real client IP instead of the proxy's.
app.set("trust proxy", 1);

// --- Security & core middleware ---
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

// Strip any keys starting with "$" or containing "." from req.body/query/params
// so a crafted payload like { "email": { "$gt": "" } } can never be used for
// a MongoDB operator-injection attack against Mongoose queries.
app.use(mongoSanitize());

// Guard against HTTP Parameter Pollution (e.g. ?status=SUCCESS&status=FAILED
// resolving to an array where a controller expects a single string).
app.use(hpp());

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Baseline rate limit across the whole API, with a stricter limit layered
// on top for the auth endpoints specifically to slow down brute force /
// credential-stuffing attempts.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later" },
});
app.use("/api", apiLimiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later" },
});
app.use("/api/auth", authLimiter);

// --- Health check ---
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "API is healthy", data: { uptime: process.uptime() } });
});

// --- Routes ---
app.use("/api/auth", authRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/airtime", airtimeRoutes);
app.use("/api/data", dataRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/users", userRoutes);

// --- Error handling (must be last) ---
app.use(notFound);
app.use(errorHandler);

export default app;
