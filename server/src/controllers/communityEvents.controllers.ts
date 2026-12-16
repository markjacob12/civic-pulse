import { success, z } from "zod";
import type { Request, Response } from "express";
import { communityEventsServices } from "../services/communityEvents.services.js";
import { uploadCloundinary } from "../utils/cloudinary.utils.js";

const communityEventsSchema = z.object({
  eventTitle: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Must be at least 5 chracters long"),
  eventDate: z.string(),
  eventTime: z.string(),
  locationOrVenue: z.string().trim().toLowerCase(),
  category: z.string().trim().toLowerCase(),
  organizer: z.string().trim().toLowerCase(),
  description: z.string().trim().max(300),
  communityEventsBannerImageUrl: z.string().url().optional(),
});

export const communityEventsControllers = {
  async createCommunityEvents(req: Request, res: Response) {
    const validation = communityEventsSchema.safeParse(req.body);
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
      const files = req.file as Express.Multer.File;
      if (!files) {
        return res
          .status(400)
          .json({ success: false, message: "Banner required" });
      }

      const bannerUrl = await uploadCloundinary.upload(files.buffer);

      const userId = (req as any).user?.id || req.body.userId;

      const finalData = {
        ...validation.data,
        communityEventsBannerImageUrl: bannerUrl,
        userId: userId,
      };
      const newCommunityEvents =
        await communityEventsServices.createCommunityEvents(finalData);

      return res.status(201).json({
        success: true,
        message: "Community Event created successfully",
        data: newCommunityEvents,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Community Event is unsuccessfully created",
        details: error.message,
      });
    }
  },

  async getCommunityEvents(req: Request, res: Response) {
    try {
      const response = await communityEventsServices.getCommunityEvents();
      return res.status(201).json({
        success: true,
        message: "Successfully to fetch community events data",
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully to fetch community event data",
      });
    }
  },

  async deleteCommunityEvents(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id || typeof id !== "string") {
        return res.status(400).json({ error: "Invalid ID provided" });
      }

      await communityEventsServices.deleteCommunityEvents(id);
      return res.status(200).json({
        success: true,
        message: "Successfully delete community event data",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully delete community event data",
      });
    }
  },

  async eventRegister(req: Request, res: Response) {
    try {
      const { userId, eventId } = req.body;

      if (!userId || !eventId) {
        return res.status(400).json({
          success: false,
          message: "User ID and Event ID are required to proceed.",
        });
      }

      const response = await communityEventsServices.eventRegister(
        userId,
        eventId,
      );
      res.status(201).json({
        success: true,
        message: "You have successfully registered for the event.",
        data: response,
      });
    } catch (error: any) {
      if (
        error.code === "P2002" ||
        error.message?.includes("Unique constraint")
      ) {
        return res.status(400).json({
          success: false,
          message: "You are already registered for this event.",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Failed to register for the event. Please try again.",
      });
    }
  },
};
