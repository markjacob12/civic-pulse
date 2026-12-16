import { PrismaClient } from "@prisma/client";
import type { EmergencyAlretDTO } from "../types/emergencyAlret.type.js";

const prisma = new PrismaClient();

export const emergencyAlretRepositories = {
  async createEmergencyAlret(data: EmergencyAlretDTO, userId: string) {
    return await prisma.emergency_alrets.create({
      data: {
        user_id: userId,
        evacuation_center_id: data.evacuationCenterId ?? null,
        emergency_alret_title: data.emergencyAlretsTitle,
        emergency_type: data.emergencyType,
        severity_level: data.severityLevel,
        affected_areas: data.affectedBarngay,
        recommended_evacaution_center: data.recommendEvacuationCenter,
        emergency_description: data.emergencyDescription,
        status: data.status || "Active",
      },
    });
  },

  async getEmergencyAlret() {
    return await prisma.emergency_alrets.findMany();
  },

  async updateResolveEmergencyAlret(
    emergencyId: string,
    data: EmergencyAlretDTO,
  ) {
    return await prisma.emergency_alrets.update({
      where: { id: emergencyId },
      data: { status: data.status || "Resolved" },
    });
  },

  async deleteEmergencyAlret(emergencyId: string) {
    return await prisma.emergency_alrets.delete({
      where: {
        id: emergencyId,
      },
    });
  },
};
