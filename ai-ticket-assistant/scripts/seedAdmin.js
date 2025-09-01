import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { User } from '../models/user.model.js'
import bcrypt from 'bcrypt';
async function run() {
  try {
    // use process.env
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const existing = await User.findOne({ email: process.env.INIT_ADMIN_EMAIL });
    if (existing) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(process.env.INIT_ADMIN_PASS, 10);

    const admin = new User({
      email: process.env.INIT_ADMIN_EMAIL,
      password: hashedPassword, // ideally hash before save
      role: "admin",
    });

    await admin.save();
    console.log("✅ Admin seeded:", admin.email);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed", err);
    process.exit(1);
  }
}

run();
