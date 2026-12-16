import { Router } from "express";
import { emergencyAlretControllers } from "../controllers/emergencyAlret.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/create-emergency-alret",
  verifyToken,
  emergencyAlretControllers.createEmergencyAlret,
);

router.get("/", verifyToken, emergencyAlretControllers.getEmergencyAlret);

router.patch(
  "/:emergencyId",
  verifyToken,
  emergencyAlretControllers.updateResolveEmergencyAlret,
);

router.delete(
  "/delete/:emergencyId",
  verifyToken,
  emergencyAlretControllers.deleteEmergencyAlret,
);
export default router;
