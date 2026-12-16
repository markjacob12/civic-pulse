import { announcementRepositories } from "../repositories/announcement.repositories.js";
import type { AnnouncementDTO } from "../types/announcement.types.js";

export const announcementServices = {
  async createAnnouncement(data: AnnouncementDTO, userId: string) {
    try {
      return await announcementRepositories.createAnnouncement(data, userId);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  async getAnnouncement() {
    try {
      return await announcementRepositories.getAnnouncement();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async deleteAnnouncement(id: string) {
    try {
      return await announcementRepositories.deleteAnnouncement(id);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
