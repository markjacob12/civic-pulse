import { PrismaClient } from "@prisma/client";
import type { EvacuationCenterDTO } from "../types/evacuationCenter.types.js";

const prisma = new PrismaClient();

export const evacuationCenterRepositories = {
  async createEvacutionCentrer(data: EvacuationCenterDTO, userId: string) {
    return await prisma.evacuation_centers.create({
      data: {
        evacution_ceneter_name: data.evacuationCenterName,
        barngay: data.barngay,
        center_type: data.centerType,
        complete_address: data.completeAddress,
        latitude: data.latitude,
        longitude: data.longitude,
        maxinum_capacity: data.maxinumCapacity,
        current_occupancy: data.currentOccupancy,
        operation_status: data.operationStatus,
        contact_person: data.contactPerson,
        emergency_contact_number: data.emergencyContactNumber,
        user_id: userId,
      },
    });
  },

  async getEvacuationCenterDataAdmin(userId: string) {
    return await prisma.evacuation_centers.findMany({
      where: { user_id: userId },
      orderBy: { created_at: "desc" },
    });
  },

  async updateEvacuationCenter(
    evacuationCenterId: string,
    data: EvacuationCenterDTO,
  ) {
    return await prisma.evacuation_centers.update({
      where: { id: evacuationCenterId },
      data: {
        evacution_ceneter_name: data.evacuationCenterName,
        barngay: data.barngay,
        center_type: data.centerType,
        complete_address: data.completeAddress,
        latitude: data.latitude,
        longitude: data.longitude,
        maxinum_capacity: data.maxinumCapacity,
        current_occupancy: data.currentOccupancy,
        operation_status: data.operationStatus,
        contact_person: data.contactPerson,
        emergency_contact_number: data.emergencyContactNumber,
      },
    });
  },

  async deleteEvacuationCenter(evacuationCenterId: string) {
    return await prisma.evacuation_centers.delete({
      where: {
        id: evacuationCenterId,
      },
    });
  },

  async getEvacuationCenterDataUser() {
    return await prisma.evacuation_centers.findMany();
  },
};
