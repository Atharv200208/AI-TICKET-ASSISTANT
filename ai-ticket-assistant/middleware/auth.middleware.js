import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import asyncHandler from "express-async-handler";

export const authenticate = asyncHandler(async (req, res, next) => {
  // Grab the header
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "Access Denied. No token provided." });
  }

  // Now safely split
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded._id).select("-password");

    if(!user){
      return res
      .status(401)
      .json({
        message: "User not found",
      })
    }
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ 
      error: "Invalid token.",
      error: err.message,
     });
  }

});
