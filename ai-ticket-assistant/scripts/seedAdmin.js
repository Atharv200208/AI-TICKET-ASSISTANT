import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../models/user.model";

dotenv.config();
const MONGO = process.env.MONGO_URI
const ADMIN_EMAIL = "atharvr10@gmail.com"
const ADMIN_PASS = "Atharvisgreat@123"

async function run(){
    await mongoose.connect(MONGO);
    const existing = await User.findOne({email: ADMIN_EMAIL});
    if(existing){
        console.log("Admin already exists")
        process.exit(0)
    }

    const admin = new User({
        email: ADMIN_EMAIL,
        password: ADMIN_PASS,
        role: "admin",
    })
    await admin.save()
    console.log("Admin created successfully", ADMIN_EMAIL)
    await mongoose.disconnect()
    process.exit(0)
}

run().catch(err => {
    console.error("Error creating admin", err)
    process.exit(1)
})