import { useCallback } from "react";
import type { AnnouncementType } from "../types/announcement.type";
import { announcementService } from "../services/announcement.service";

export const useAnnouncement = () => {
  const createAnnouncement = useCallback(async (data: AnnouncementType) => {
    try {
      const formData = new FormData();

      const textFields = {
        announcementTitle: data.announcementTitle,
        category: data.category,
        advisoryPriority: data.advisoryPriority,
        executiveSummary: data.executiveSummary,
        fullArticle: data.fullArticle,
      };

      Object.entries(textFields).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (data.bannerImageFile) {
        formData.append("bannerImageFile", data.bannerImageFile);
      }

      const response = await announcementService.createAnnouncement(formData);
      return response.data;
    } catch (error) {
      console.error("Failed to create announcement", error);
      throw error;
    }
  }, []);

  const getAnnouncement = useCallback(async () => {
    try {
      const response = await announcementService.getAnnouncement();
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }, []);

  const deleteAnnouncement = useCallback(async (id: string) => {
    try {
      return await announcementService.deleteAnnouncement(id);
    } catch (error) {
      console.error("Failed to delete announcement", error);
      throw error;
    }
  }, []);

  return { createAnnouncement, getAnnouncement, deleteAnnouncement };
};
