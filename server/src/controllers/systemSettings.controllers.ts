import z, { success } from "zod";
import type { Request, Response } from "express";
import { systemSettingsServices } from "../services/systemSettings.services.js";

const systemSettingsSchema = z.object({
  communityJurisdictionName: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Must be at least 5 chracters long"),
  officialMunicipalEmail: z
    .string()
    .trim()
    .email("Invalid email format")
    .toLowerCase(),
  physicalCommandCenterAddress: z.string().trim().toLowerCase(),
  disasterOfficePhone: z.string(),
  bureauofFireProtection: z.string(),
  ambulanceAndTraumaEMSPhone: z.string(),
  policePrecinctDeskPhone: z.string(),
});
export type SystemSettingsDTO = z.infer<typeof systemSettingsSchema>;

export const systemSettingsControllers = {
  async createSystemSettings(req: Request, res: Response) {
    const validation = systemSettingsSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(500).json({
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
          .json({ success: false, message: "Unauthorized:No user Id found" });
      }

      const newSystemSettings =
        await systemSettingsServices.createSystemSettings(
          userId,
          validation.data,
        );

      return res.status(200).json({
        success: true,
        message: "Successfully create system settings information",
        data: newSystemSettings,
      });
    } catch (error) {
      return res.status(500).json(500).json({
        success: false,
        message: "Unsuccessfully create system settings information",
      });
    }
  },

  async getSystemSettingsData(req: Request, res: Response) {
    try {
      const respond = await systemSettingsServices.getSystemSettingsData();
      return res.status(200).json({
        success: true,
        message: "Successfully fetch system settings data",
        data: respond,
      });
    } catch (error) {
      return res
        .status(500)
        .json({
          success: false,
          message: "Unsuccessfully fetch system settings data",
        });
    }
  },
};
