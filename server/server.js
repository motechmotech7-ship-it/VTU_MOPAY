import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDB, disconnectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`[server] Running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
  });

  function shutdown(signal) {
    console.log(`[server] ${signal} received, shutting down gracefully`);
    server.close(async () => {
      console.log("[server] HTTP server closed");
      await disconnectDB();
      console.log("[server] MongoDB connection closed");
      process.exit(0);
    });
    // Force-exit if connections haven't drained in time
    setTimeout(() => process.exit(1), 10_000).unref();
  }

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

start();

// Guard against unhandled promise rejections / exceptions crashing the
// process silently - log them so they show up in deployment logs.
process.on("unhandledRejection", (err) => {
  console.error(`[server] Unhandled rejection: ${err.message}`);
});

process.on("uncaughtException", (err) => {
  console.error(`[server] Uncaught exception: ${err.message}`);
  process.exit(1);
});
