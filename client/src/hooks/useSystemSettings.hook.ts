import { systemSettingsService } from "../services/systemSettings.service";
import type { SystemSettingsType } from "../types/systemSettings.type";

export const useSystemSettings = () => {
  const createSystemSettings = async (data: SystemSettingsType) => {
    try {
      const respond = await systemSettingsService.createSystemSettings(data);
      return respond.dat;
    } catch (error) {
      console.error("Failed to create system setting");
      throw error;
    }
  };

  const getSystemSettingsData = async () => {
    try {
      const respond = await systemSettingsService.getSystemSettingsData();
      return respond.data;
    } catch (error) {
      console.error("Failed to fetch sys settings data");
      throw error;
    }
  };
  return { createSystemSettings, getSystemSettingsData };
};
