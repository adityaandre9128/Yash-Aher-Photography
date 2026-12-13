import mongoose from "mongoose";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.warn(
    "[mongodb] DATABASE_URL is not set. API routes that touch the database will fail until it is configured in .env"
  );
}

// Reuse the connection across hot-reloads / serverless invocations.
let cached = global._mongooseConnection;
if (!cached) {
  cached = global._mongooseConnection = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    if (!DATABASE_URL) {
      throw new Error(
        "DATABASE_URL is missing. Add it to your .env file (see .env.example)."
      );
    }
    cached.promise = mongoose
      .connect(DATABASE_URL, { bufferCommands: false })
      .then((m) => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
