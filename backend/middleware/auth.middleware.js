import jwt from 'jsonwebtoken'
import User from "../models/user.model.js"

export const authMiddleWare = async(req, res, next) => {
  const token = req?.cookies?.accessToken;
  try {
    if(!token) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }    

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const user = await User.findById(decoded._id).select("-password");
    if(!user) {
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    req.user = user;
    next();
  } catch (error) {
      console.error("Token verification failed:", error);
      return res.status(403).json({ error: "Invalid or expired token" });
  }
}