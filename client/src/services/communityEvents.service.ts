import axios from "axios";
import api from "../api/axios";

export const communityEventsService = {
  async createCommunityEvents(formData: FormData) {
    try {
      const response = await api.post(
        "/community-events/create-community-events",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to create community events",
        );
      }
      throw new Error(
        "An unxepected occurred while creating the community events",
      );
    }
  },

  async getCommunityEvents() {
    try {
      const response = await api.get("/community-events");
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to fetch community envents",
        );
      }
      throw new Error(
        "An unxepected occurred while fetching the community events data",
      );
    }
  },

  async deleteCommunityEvents(id: string) {
    try {
      const response = await api.delete(`/community-events/delete/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to delete community events",
        );
      }
      throw new Error(
        "An unxepected occurred while deleting the community events data",
      );
    }
  },

  async eventRegister(userId: string, eventId: string) {
    try {
      const response = await api.post("/community-events/event-regiter", {
        userId,
        eventId,
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to regiter in events",
        );
      }
      throw new Error("An unxepected occurred while regiter the events");
    }
  },
};
