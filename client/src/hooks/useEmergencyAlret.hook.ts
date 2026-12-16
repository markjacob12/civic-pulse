import { emergencyAlretService } from "../services/emergencyAlrets.service";
import type { EmergencyAlretsType } from "../types/emergencyAlret.type";
import type { UpdateEmergencyAlretStatusPayload } from "../types/emergencyAlret.type";

export const useEmergencyAlret = () => {
  const createEmergencyAlret = async (data: EmergencyAlretsType) => {
    try {
      const response = await emergencyAlretService.createEmergencyAlret(data);
      return response.data;
    } catch (error) {
      console.error("Failed to create emergency alret", error);
      throw error;
    }
  };

  const getEmergencyAlret = async () => {
    try {
      const response = await emergencyAlretService.getEmergencyAlret();
      return response.data;
    } catch (error) {
      console.error("Failed fetch emergency alret", error);
      throw error;
    }
  };

  const updateResolveEmergencyAlret = async (
    emergencyId: string,
    data: UpdateEmergencyAlretStatusPayload,
  ) => {
    try {
      const response = await emergencyAlretService.updateResolveEmergencyAlret(
        emergencyId,
        data,
      );
      return response.data;
    } catch (error) {
      console.error("Failed to update emergency alret", error);
      throw error;
    }
  };

  const deleteEmergencyAlret = async (emergencyId: string) => {
    try {
      const response =
        await emergencyAlretService.deleteEmergencyAlret(emergencyId);
      return response.data;
    } catch (error) {
      console.error("Failed to delete emergency alret", error);
      throw error;
    }
  };
  return {
    createEmergencyAlret,
    getEmergencyAlret,
    updateResolveEmergencyAlret,
    deleteEmergencyAlret,
  };
};
