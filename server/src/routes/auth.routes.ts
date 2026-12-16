import { Router } from "express";
import { authControllers } from "../controllers/auth.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/register", authControllers.register);
router.post("/login", authControllers.login);
router.get("/", verifyToken, authControllers.getCurrentUser);
router.patch("/:userId", verifyToken, authControllers.updateProfile);
export default router;
