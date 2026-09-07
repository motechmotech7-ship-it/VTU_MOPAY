import mongoose from "mongoose";

// Fail fast on any query field that isn't explicitly defined in a schema,
// instead of silently ignoring it - this is a second layer of defense
// against operator-injection payloads on top of express-mongo-sanitize in
// app.js, and it also catches typos in application code (e.g. filtering
// on a field name that was renamed) during development.
mongoose.set("strictQuery", true);

// Building indexes on every boot is fine (and desirable) in development,
// but a large production collection shouldn't pay that cost on every
// deploy - production environments are expected to run index builds
// deliberately (e.g. via a migration step) rather than implicitly here.
mongoose.set("autoIndex", process.env.NODE_ENV !== "production");

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("[db] MONGO_URI is not defined in environment variables");
    process.exit(1);
  }

  mongoose.connection.on("error", (error) => {
    console.error(`[db] Connection error: ${error.message}`);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[db] MongoDB disconnected");
  });

  mongoose.connection.on("reconnected", () => {
    console.log("[db] MongoDB reconnected");
  });

  try {
    const conn = await mongoose.connect(uri, {
      // Fail fast instead of hanging indefinitely if the database is
      // unreachable, so a bad MONGO_URI shows up as a clear startup error.
      serverSelectionTimeoutMS: 10_000,
      maxPoolSize: 10,
    });
    console.log(`[db] MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[db] Initial connection failed: ${error.message}`);
    process.exit(1);
  }
}

// Used during graceful shutdown (see server.js) so an app restart or
// deploy doesn't leave the driver's connection pool hanging open.
export async function disconnectDB() {
  await mongoose.connection.close();
}
