import { PrismaClient } from "@prisma/client";
import type { SystemSettingsDTO } from "../types/systemSettings.type.js";
const prisma = new PrismaClient();

export const systemSettingsRepositories = {
  async createSystemSettings(userId: string, data: SystemSettingsDTO) {
    return await prisma.system_settings.create({
      data: {
        user_id: userId,
        community_jurisdiction_name: data.communityJurisdictionName,
        official_municipal_email: data.officialMunicipalEmail,
        physical_command_center_address: data.physicalCommandCenterAddress,
        disaster_office_phone: data.disasterOfficePhone,
        bureau_of_fire_protection_phone: data.bureauofFireProtection,
        ambulance_trauma_ems_phone: data.ambulanceAndTraumaEMSPhone,
        police_precinct_desk_phone: data.policePrecinctDeskPhone,
      },
    });
  },

  async getSystemSettingsData() {
    return await prisma.system_settings.findMany();
  },
};
