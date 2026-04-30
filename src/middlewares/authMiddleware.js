import { verifyToken } from "../utils/jwt.js";
import User from "../modules/userModule.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res
      .status(401)
      .json({ message: "Not authorized. No token provided." });
  }

  try {
    const decoded = verifyToken(token);

    const user = await User.findById(decoded.id).select("-password");
 
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.message === "Token expired") {
      return res
        .status(401)
        .json({ message: "Token expired. Please login again." });
    }
    if (error.message === "Invalid token") {
      return res.status(401).json({ message: "Invalid token." });
    }
    return res.status(401).json({ message: "Not authorized." });
  }
};


export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Admin only." });
  }
};
