import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";

const checkAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header) {
      return res.status(401).json({ message: "Authorization header missing", status: false });
    }

    const token = header.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing", status: false });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userSchema.findById(decoded._id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found", status: false });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token", status: false });
  }
};

export default checkAuth;
