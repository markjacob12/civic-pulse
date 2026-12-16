import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.header("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Access Denied: Token missing" });
    }

    const secret = process.env.JWT_SECRET || "supsersecretkey";
    const decoded = jwt.verify(token, secret) as JwtPayload;

    (req as any).user = decoded;
    next();
  } catch (error: any) {
    console.error("JWT VERIFY ERROR", error.message);
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token",
      details: error.message,
    });
  }
};
