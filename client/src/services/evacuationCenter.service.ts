import axios from "axios";
import api from "../api/axios";
import type { EvacuationCenterType } from "../types/evacuationCenter.type";

export const evacuationCenterService = {
  async createEvacuationCenter(data: EvacuationCenterType) {
    try {
      const response = await api.post(
        "/evacuation-center/create-evacuation-center",
        data,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to create evacuation center",
        );
      }
      throw new Error(
        "An unxepected occurred while creating evacuation center",
      );
    }
  },

  async getEvacuationCenterDataAdmin() {
    try {
      const response = await api.get(
        "/evacuation-center/admin-evacuation-center",
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message ||
            "Failed to fetch evacuation center data",
        );
      }
      throw new Error(
        "An unxepected occurred while fetching evacuation center data",
      );
    }
  },

  async updateEvacuationCenter(
    evacuationCenterId: string,
    data: EvacuationCenterType,
  ) {
    try {
      const response = await api.patch(
        `/evacuation-center/${evacuationCenterId}`,
        data,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to update evacuation center",
        );
      }
      throw new Error(
        "An unxepected occurred while updating evacuation center",
      );
    }
  },

  async deleteEvacuationCenter(evacuationCenterId: string) {
    try {
      const respond = await api.delete(
        `/evacuation-center/delete/${evacuationCenterId}`,
      );
      return respond.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message ||
            "Failed to delete evacuation center data",
        );
      }
      throw new Error(
        "An unxepected occurred while deleting evacuation center data",
      );
    }
  },

  async getEvacuationCenterDataUser() {
    try {
      const respond = await api.get("/evacuation-center");
      return respond.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message ||
            "Failed to fetch evacuation center data",
        );
      }
      throw new Error(
        "An unxepected occurred while fetching evacuation center data",
      );
    }
  },
};
