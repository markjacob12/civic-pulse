import axios from "axios";
import api from "../api/axios";
import type { EmergencyAlretsType } from "../types/emergencyAlret.type";
import type { UpdateEmergencyAlretStatusPayload } from "../types/emergencyAlret.type";

export const emergencyAlretService = {
  async createEmergencyAlret(data: EmergencyAlretsType) {
    try {
      const response = await api.post(
        "/emergency-alret/create-emergency-alret",
        data,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to create emergency alret",
        );
      }
      throw new Error("An unxepected occurred while creating emergency alret");
    }
  },

  async getEmergencyAlret() {
    try {
      const response = await api.get("/emergency-alret");
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to fetch emregency alret",
        );
      }
      throw new Error("An unxepected occurred while fetching emregency alret");
    }
  },

  async updateResolveEmergencyAlret(
    emergencyId: string,
    data: UpdateEmergencyAlretStatusPayload,
  ) {
    try {
      const response = await api.patch(`/emergency-alret/${emergencyId}`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to update emergency alret",
        );
      }
      throw new Error(
        "An unexpected error occurred while updating emergency alret",
      );
    }
  },

  async deleteEmergencyAlret(emergencyId: string) {
    try {
      const response = await api.delete(
        `/emergency-alret/delete/${emergencyId}`,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to delete emergency alret",
        );
      }
      throw new Error(
        "An unexpected errro occurred while deleting emergency alret",
      );
    }
  },
};
