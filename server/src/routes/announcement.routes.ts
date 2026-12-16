import { Router } from "express";
import { announcementController } from "../controllers/announcement.controllers.js";
import upload from "../middleware/upload.middleware.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();
router.post(
  "/create-announcement",
  verifyToken,
  upload.single("bannerImageFile"),
  announcementController.createAnnouncement,
);
router.get("/", verifyToken, announcementController.getAnnouncement);
router.delete(
  "/delete/:id",
  verifyToken,
  announcementController.deleteAnnouncement,
);
export default router;
