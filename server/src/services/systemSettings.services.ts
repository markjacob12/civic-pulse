import { systemSettingsRepositories } from "../repositories/systemSettings.repositories.js";
import type { SystemSettingsDTO } from "../types/systemSettings.type.js";

export const systemSettingsServices = {
  async createSystemSettings(userId: string, data: SystemSettingsDTO) {
    try {
      return await systemSettingsRepositories.createSystemSettings(
        userId,
        data,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getSystemSettingsData() {
    try {
      return await systemSettingsRepositories.getSystemSettingsData();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
