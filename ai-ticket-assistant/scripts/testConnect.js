// scripts/testConnect.js
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

(async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("MONGO_URI not set");
    console.log("Trying to connect to:", uri.split("@")[1].slice(0,60) + "...");
    await mongoose.connect(uri);
    console.log("Connected ✅");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Connection failed ❌", err);
    process.exit(1);
  }
})();
