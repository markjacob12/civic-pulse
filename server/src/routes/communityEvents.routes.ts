import { Router } from "express";
import { communityEventsControllers } from "../controllers/communityEvents.controllers.js";
import upload from "../middleware/upload.middleware.js";
import { verifyToken } from "../middleware/auth.middleware.js";
const router = Router();

router.post(
  "/create-community-events",
  verifyToken,
  upload.single("bannerImageFile"),
  communityEventsControllers.createCommunityEvents,
);

router.get("/", verifyToken, communityEventsControllers.getCommunityEvents);
router.delete(
  "/delete/:id",
  verifyToken,
  communityEventsControllers.deleteCommunityEvents,
);
router.post(
  "/event-regiter",
  verifyToken,
  communityEventsControllers.eventRegister,
);
export default router;
