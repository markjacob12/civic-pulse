import z, { success } from "zod";
import type { Request, Response } from "express";
import { evacuationCenterServices } from "../services/evacuationCenter.services.js";

const evacuationCenterSchema = z.object({
  evacuationCenterName: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Must be at least 5 chracters long"),
  barngay: z.string().trim().toLowerCase(),
  centerType: z.string().trim().toLowerCase(),
  completeAddress: z.string().trim().toLowerCase(),
  latitude: z.coerce.number(),
  longitude: z.coerce.number(),
  maxinumCapacity: z.string(),
  currentOccupancy: z.string(),
  operationStatus: z.string(),
  contactPerson: z.string().trim().toLowerCase(),
  emergencyContactNumber: z.string(),
});

export type EvacuationCenterDTO = z.infer<typeof evacuationCenterSchema>;

export const evacuationCenterControllers = {
  async createEvacuationCenter(req: Request, res: Response) {
    const validation = evacuationCenterSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: validation.error?.issues.map((issues) => ({
          field: issues.path[0],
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
      const newEvacuationCenter =
        await evacuationCenterServices.createEvacutionCenter(
          validation.data,
          userId,
        );
      return res.status(201).json({
        success: true,
        message: "Successfully create evacuation center",
        data: newEvacuationCenter,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully create evacuation center",
      });
    }
  },

  async getEvacuationCenterDataAdmin(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id || (req as any).user?.userId;

      if (!userId) {
        return res
          .status(401)
          .json({ success: false, message: "Unauthorized: No user ID found" });
      }
      const respond =
        await evacuationCenterServices.getEvacuationCenterDataAdmin(userId);
      return res.status(200).json({
        success: true,
        message: "Successfully fetch evacuation center data",
        data: respond,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully fetch evacuation data",
      });
    }
  },

  async updateEvacuationCenter(req: Request, res: Response) {
    try {
      const { evacuationCenterId } = req.params;
      const validEvacuationCenterId = Array.isArray(evacuationCenterId)
        ? evacuationCenterId[0]
        : evacuationCenterId;

      if (!validEvacuationCenterId) {
        return res
          .status(400)
          .json({ success: false, message: "Evacuaton Center Id is required" });
      }

      const data: EvacuationCenterDTO = req.body;

      const newUpdateEvacuationCenter =
        await evacuationCenterServices.updateEvacuationCenter(
          validEvacuationCenterId,
          data,
        );

      return res.status(200).json({
        success: true,
        message: "Successfully update evacuation center",
        data: newUpdateEvacuationCenter,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully update evacuation center",
      });
    }
  },

  async deleteEvacuationCenter(req: Request, res: Response) {
    try {
      const { evacuationCenterId } = req.params;
      const validEvacuationCenterId = Array.isArray(evacuationCenterId)
        ? evacuationCenterId[0]
        : evacuationCenterId;

      if (!validEvacuationCenterId) {
        return res
          .status(400)
          .json({ success: false, message: "Evacuaton Center Id is required" });
      }

      await evacuationCenterServices.deleteEvacuationCenter(
        validEvacuationCenterId,
      );
      return res.status(200).json({
        success: true,
        message: "Successfully delete evacuation center data",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully delete evacautaion center data",
      });
    }
  },

  async getEvacuationCenterDataUser(req: Request, res: Response) {
    try {
      const respond =
        await evacuationCenterServices.getEvacuationCenterDataUser();
      return res.status(200).json({
        success: true,
        message: "Successfully fetch evacuation center data",
        data: respond,
      });
    } catch (error) {
      return res
        .status(500)
        .json({
          success: false,
          message: "Unsuccessfully fetch evacautaion center",
        });
    }
  },
};
