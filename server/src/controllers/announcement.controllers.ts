import z from "zod";
import type { Request, Response } from "express";
import { announcementServices } from "../services/announcement.services.js";
import { uploadCloundinary } from "../utils/cloudinary.utils.js";

const announcementSchema = z.object({
  announcementTitle: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Must be at least 5 chracters long"),
  category: z.string(),
  advisoryPriority: z.string(),
  executiveSummary: z.string().trim().max(300),
  fullArticle: z.string().trim().max(500),
  announcementBannerUrl: z.string().url().optional(),
});

export type AnnouncementDTO = z.infer<typeof announcementSchema>;

export const announcementController = {
  async createAnnouncement(req: Request, res: Response) {
    const validation = announcementSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        message: "Validation Error",
        errors: validation.error?.issues.map((issues) => ({
          field: issues.path[0],
          message: issues.message,
        })),
      });
    }

    try {
      const userId = (req as any).user?.id || (req as any).user?.userId;
      const files = req.file as Express.Multer.File;
      if (!files) {
        return res
          .status(400)
          .json({ success: false, message: "Banner Required" });
      }

      const announcementBannerUrl = await uploadCloundinary.upload(
        files.buffer,
      );
      const finalData = { ...validation.data, announcementBannerUrl };
      const newAnnoucement = await announcementServices.createAnnouncement(
        finalData,
        userId,
      );

      return res.status(201).json({
        success: true,
        message: "Announcement created successfully",
        data: newAnnoucement,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Announcement is unsuccessfully created",
        details: error.message,
      });
    }
  },

  async getAnnouncement(req: Request, res: Response) {
    try {
      const respond = await announcementServices.getAnnouncement();
      return res.status(201).json({
        success: true,
        message: "Successfully fetch data",
        data: respond,
      });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ success: false, message: "Unsuccessfully fetch data" });
    }
  },

  async deleteAnnouncement(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id || typeof id !== "string") {
        return res.status(400).json({ error: "Invalid ID provided" });
      }
      await announcementServices.deleteAnnouncement(id);
      return res
        .status(200)
        .json({ success: true, message: "Announcement deleted successfully" });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, message: "Failed to delete announcement" });
    }
  },
};
