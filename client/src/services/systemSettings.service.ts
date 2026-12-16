import axios from "axios";
import api from "../api/axios";
import type { SystemSettingsType } from "../types/systemSettings.type";

export const systemSettingsService = {
  async createSystemSettings(data: SystemSettingsType) {
    try {
      const respond = await api.post(
        "/system-settings/create-system-settings",
        data,
      );
      return respond.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        error.response?.data?.message || "Failed to create system settings";
      }
      throw new Error("An unexpected occurred while creating system settings");
    }
  },

  async getSystemSettingsData() {
    try {
      const respond = await api.get("/system-settings");
      return respond.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message ||
            "Failed to fetch system settings data",
        );
      }
      throw new Error(
        "An unexpected error occurred while fetching system settings data",
      );
    }
  },
};
