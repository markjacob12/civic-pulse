import { Router } from "express";
import { reportCommunityIssueControllers } from "../controllers/reportCommunityIssue.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = Router();
router.post(
  "/create-community-report-issue",
  verifyToken,
  upload.single("bannerImageFile"),
  reportCommunityIssueControllers.createReportCommunityIssue,
);
router.get(
  "/",
  verifyToken,
  reportCommunityIssueControllers.getReportCommunityIssue,
);

router.get(
  "/admin/community-report",
  verifyToken,
  reportCommunityIssueControllers.getAllCommunityReportAdmin,
);

router.patch(
  "/:reportId",
  verifyToken,
  upload.single("bannerImageFile"),
  reportCommunityIssueControllers.updateCommunityIssueReport,
);

router.get(
  "/",
  verifyToken,
  reportCommunityIssueControllers.getReportCommunityUpdate,
);

router.get(
  "/user/community-report",
  verifyToken,
  reportCommunityIssueControllers.getReportCommunityUpdateUser,
);
export default router;
