import axios from "axios";
import api from "../api/axios";

export const announcementService = {
  async createAnnouncement(formData: FormData) {
    try {
      const response = await api.post(
        "/announcement/create-announcement",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form/data",
          },
        },
      );
      return response.data;
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to create a  announcement",
        );
      }
      throw new Error(
        "An unxepected error occurred while creating the announcement",
      );
    }
  },

  async getAnnouncement() {
    try {
      const response = await api.get("/announcement");
      return response.data;
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to fetch announcement data",
        );
      }
      throw new Error("An unxepected occurred while fething announcement data");
    }
  },

  async deleteAnnouncement(id: string) {
    try {
      const response = await api.delete(`/announcement/delete/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.mesaage || "Failed to delete announcement",
        );
      }
      throw new Error("An unxepected occurred while delete announcement");
    }
  },
};
