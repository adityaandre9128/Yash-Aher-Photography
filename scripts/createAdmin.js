/**
 * Creates (or updates) the studio's admin account.
 *
 * Usage:
 *   1. Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file
 *      (or pass them as env vars inline).
 *   2. Run: npm run seed:admin
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const DATABASE_URL = process.env.DATABASE_URL;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

const AdminUserSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Studio Admin" },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

async function main() {
  if (!DATABASE_URL) {
    console.error("Missing DATABASE_URL in .env — cannot connect to MongoDB.");
    process.exit(1);
  }
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Missing ADMIN_EMAIL or ADMIN_PASSWORD in .env.");
    process.exit(1);
  }
  if (ADMIN_PASSWORD.length < 8) {
    console.error("ADMIN_PASSWORD should be at least 8 characters.");
    process.exit(1);
  }

  await mongoose.connect(DATABASE_URL);
  const AdminUser = mongoose.models.AdminUser || mongoose.model("AdminUser", AdminUserSchema);

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const email = ADMIN_EMAIL.toLowerCase().trim();

  const admin = await AdminUser.findOneAndUpdate(
    { email },
    { email, passwordHash, name: "Studio Admin" },
    { upsert: true, new: true }
  );

  console.log(`✅ Admin account ready: ${admin.email}`);
  console.log(`   Log in at /admin/login with the credentials from your .env file.`);

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to create admin account:", err);
  process.exit(1);
});
