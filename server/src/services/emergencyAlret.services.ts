import { emergencyAlretRepositories } from "../repositories/emergencyAlret.repositories.js";
import type { EmergencyAlretDTO } from "../types/emergencyAlret.type.js";

export const emergencyAlretServices = {
  async createEmergencyAlret(data: EmergencyAlretDTO, userId: string) {
    try {
      return await emergencyAlretRepositories.createEmergencyAlret(
        data,
        userId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getEmergencyAlret() {
    try {
      return await emergencyAlretRepositories.getEmergencyAlret();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async updateResolveEmergencyAlret(
    emergencyId: string,
    data: EmergencyAlretDTO,
  ) {
    try {
      return await emergencyAlretRepositories.updateResolveEmergencyAlret(
        emergencyId,
        data,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  async deleteEmergencyAlret(emergencyId: string) {
    try {
      return await emergencyAlretRepositories.deleteEmergencyAlret(emergencyId);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
