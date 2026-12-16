import { evacuationCenterService } from "../services/evacuationCenter.service";
import type { EvacuationCenterType } from "../types/evacuationCenter.type";

export const useEvacuationCenter = () => {
  const createEvacuationCenter = async (data: EvacuationCenterType) => {
    try {
      const response =
        await evacuationCenterService.createEvacuationCenter(data);
      return response.data;
    } catch (error) {
      console.error("Failed to create evacuation center", error);
      throw error;
    }
  };

  const getEvacuationCenterDataAdmin = async () => {
    try {
      const response =
        await evacuationCenterService.getEvacuationCenterDataAdmin();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch evacuation center data", error);
      throw error;
    }
  };

  const updateEvacuationCenter = async (
    evacuationCenterId: string,
    data: EvacuationCenterType,
  ) => {
    try {
      const response = await evacuationCenterService.updateEvacuationCenter(
        evacuationCenterId,
        data,
      );
      return response.data;
    } catch (error) {
      console.error("Failed to update the evacuation center");
      throw error;
    }
  };

  const deleteEvacuationCenter = async (evacuationCenterId: string) => {
    try {
      const response =
        await evacuationCenterService.deleteEvacuationCenter(
          evacuationCenterId,
        );
      return response.data;
    } catch (error) {
      console.error("Failed to delete evacuation center data");
      throw error;
    }
  };

  const getEvacuationCenterDataUser = async () => {
    try {
      const response =
        await evacuationCenterService.getEvacuationCenterDataUser();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch evacuation center data", error);
      throw error;
    }
  };
  return {
    createEvacuationCenter,
    getEvacuationCenterDataAdmin,
    updateEvacuationCenter,
    deleteEvacuationCenter,
    getEvacuationCenterDataUser,
  };
};
