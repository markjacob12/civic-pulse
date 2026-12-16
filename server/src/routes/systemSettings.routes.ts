import { Router } from "express";
import { systemSettingsControllers } from "../controllers/systemSettings.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/create-system-settings",
  verifyToken,
  systemSettingsControllers.createSystemSettings,
);

router.get("/", verifyToken, systemSettingsControllers.getSystemSettingsData);
export default router;
