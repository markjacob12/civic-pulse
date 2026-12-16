import z, { success } from "zod";
import type { Request, Response } from "express";
import { emergencyAlretServices } from "../services/emergencyAlret.services.js";

const emergencyAlretSchema = z.object({
  emergencyAlretsTitle: z
    .string()
    .toLowerCase()
    .trim()
    .min(5, "Must be at least 5 chracters long"),
  emergencyType: z.string().toLowerCase().trim(),
  severityLevel: z.string().toLowerCase().trim(),
  affectedBarngay: z.string().toLowerCase().trim(),
  recommendEvacuationCenter: z.string().toLowerCase().trim(),
  emergencyDescription: z.string().toLowerCase().trim(),
});

export type EmergencyAlretDTO = z.infer<typeof emergencyAlretSchema>;

export const emergencyAlretControllers = {
  async createEmergencyAlret(req: Request, res: Response) {
    const validation = emergencyAlretSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: validation.error?.issues.map((issues) => ({
          filed: issues.path[0],
          message: issues.message,
        })),
      });
    }
    try {
      const userId = (req as any).user?.id || (req as any).user?.userId;
      if (!userId) {
        return res
          .status(401)
          .json({ success: false, message: "Unauthorized: No user Id found" });
      }

      const newEmergencyAlret =
        await emergencyAlretServices.createEmergencyAlret(
          validation.data,
          userId,
        );

      return res.status(200).json({
        success: true,
        message: "Successfully create emergency alret",
        data: newEmergencyAlret,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully create emergency alret",
      });
    }
  },

  async getEmergencyAlret(req: Request, res: Response) {
    try {
      const response = await emergencyAlretServices.getEmergencyAlret();
      return res.status(200).json({
        success: true,
        message: "Successfully fetch emergency alret",
        data: response,
      });
    } catch (error) {}
  },

  async updateResolveEmergencyAlret(req: Request, res: Response) {
    try {
      const { emergencyId } = req.params;
      const validEmergencyId = Array.isArray(emergencyId)
        ? emergencyId[0]
        : emergencyId;

      if (!validEmergencyId) {
        return res
          .status(400)
          .json({ success: false, message: "Emergency ID Required" });
      }

      const data: EmergencyAlretDTO = req.body;
      const newEmergencyUpdate =
        await emergencyAlretServices.updateResolveEmergencyAlret(
          validEmergencyId,
          data,
        );

      return res.status(200).json({
        success: true,
        message: "Successfully update emergency alret",
        data: newEmergencyUpdate,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully update emergency alret",
      });
    }
  },

  async deleteEmergencyAlret(req: Request, res: Response) {
    try {
      const { emergencyId } = req.params;
      const validEmergencyId = Array.isArray(emergencyId)
        ? emergencyId[0]
        : emergencyId;

      if (!validEmergencyId) {
        return res
          .status(400)
          .json({ success: true, message: "Invalid ID provided" });
      }

      await emergencyAlretServices.deleteEmergencyAlret(validEmergencyId);
      return res.status(200).json({
        success: true,
        message: "Successfully delete emergency alret data",
      });
    } catch (error) {
      return res
        .status(500)
        .json({
          success: false,
          message: "Unsuccessfully delete emergency alret data",
        });
    }
  },
};
