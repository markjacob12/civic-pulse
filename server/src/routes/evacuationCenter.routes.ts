import { Router } from "express";
import { evacuationCenterControllers } from "../controllers/evacuationCenter.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/create-evacuation-center",
  verifyToken,
  evacuationCenterControllers.createEvacuationCenter,
);

router.get(
  "/admin-evacuation-center",
  verifyToken,
  evacuationCenterControllers.getEvacuationCenterDataAdmin,
);

router.patch(
  "/:evacuationCenterId",
  verifyToken,
  evacuationCenterControllers.updateEvacuationCenter,
);

router.delete(
  "/delete/:evacuationCenterId",
  verifyToken,
  evacuationCenterControllers.deleteEvacuationCenter,
);

router.get(
  "/",
  verifyToken,
  evacuationCenterControllers.getEvacuationCenterDataUser,
);
export default router;
