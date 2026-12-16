import { evacuationCenterRepositories } from "../repositories/evacuationCenter.repositories.js";
import type { EvacuationCenterDTO } from "../types/evacuationCenter.types.js";

export const evacuationCenterServices = {
  async createEvacutionCenter(data: EvacuationCenterDTO, userId: string) {
    try {
      return await evacuationCenterRepositories.createEvacutionCentrer(
        data,
        userId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getEvacuationCenterDataAdmin(userId: string) {
    try {
      return await evacuationCenterRepositories.getEvacuationCenterDataAdmin(
        userId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async updateEvacuationCenter(
    evacuationCenterId: string,
    data: EvacuationCenterDTO,
  ) {
    try {
      return await evacuationCenterRepositories.updateEvacuationCenter(
        evacuationCenterId,
        data,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async deleteEvacuationCenter(evacuationCenterId: string) {
    try {
      return await evacuationCenterRepositories.deleteEvacuationCenter(
        evacuationCenterId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getEvacuationCenterDataUser() {
    try {
      return await evacuationCenterRepositories.getEvacuationCenterDataUser();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
