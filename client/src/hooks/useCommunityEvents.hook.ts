import type { CommunityEventTypes } from "../types/communityEvents.types";
import { communityEventsService } from "../services/communityEvents.service";

export const useCommunityEvents = () => {
  const createCommunityEvents = async (data: CommunityEventTypes) => {
    try {
      const formData = new FormData();

      const textFileds = {
        eventTitle: data.eventTitle,
        eventDate: data.eventDate,
        eventTime: data.eventTime,
        locationOrVenue: data.locationOrVenue,
        category: data.category,
        organizer: data.organizer,
        description: data.description,
      };

      Object.entries(textFileds).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (data.bannerImageFile) {
        formData.append("bannerImageFile", data.bannerImageFile);
      }

      const response =
        await communityEventsService.createCommunityEvents(formData);
      return response.data;
    } catch (error) {
      console.error("Failed to create community events", error);
      throw error;
    }
  };

  const getCommunityEvents = async () => {
    try {
      const response = await communityEventsService.getCommunityEvents();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch community events data ");
      throw error;
    }
  };

  const deleteCommunityEvents = async (id: string) => {
    try {
      return await communityEventsService.deleteCommunityEvents(id);
    } catch (error) {
      console.error("Failed to delete community events data ");
      throw error;
    }
  };

  const registerEvent = async (userId: string, eventId: string) => {
    try {
      const response = await communityEventsService.eventRegister(
        userId,
        eventId,
      );
      return response.data;
    } catch (error) {
      console.error("Failed to regiter in the events");
      throw error;
    }
  };
  return {
    createCommunityEvents,
    getCommunityEvents,
    deleteCommunityEvents,
    registerEvent,
  };
};
