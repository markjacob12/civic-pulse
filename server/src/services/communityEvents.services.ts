import { communityEventsRepositories } from "../repositories/communityEvents.repositories.js";
import type { CommunityEventDTO } from "../types/communityEvents.types.js";

export const communityEventsServices = {
  async createCommunityEvents(data: CommunityEventDTO & { userId: string }) {
    try {
      return await communityEventsRepositories.createCommunityEvents(data);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getCommunityEvents() {
    try {
      return await communityEventsRepositories.getCommunityEvents();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async deleteCommunityEvents(id: string) {
    try {
      return await communityEventsRepositories.deleteCommunityEvents(id);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async eventRegister(userId: string, eventId: string) {
    try {
      return await communityEventsRepositories.eventRegister(userId, eventId);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
