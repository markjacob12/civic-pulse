import z, { success } from "zod";
import type { Request, Response } from "express";
import type { UpdateReportCommunityIssueDTO } from "../types/reportCommunityIssue.type.js";
import { reportCommunityIssueServices } from "../services/reportCommunityIssue.services.js";
import { uploadCloundinary } from "../utils/cloudinary.utils.js";

const communityReportIssueSchema = z.object({
  issueCategory: z.string().trim(),
  reportTitle: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Must be at least 5 chracters long"),
  landMark: z
    .string()
    .trim()
    .toLowerCase()
    .min(6, "Must be at least 6 chracters long"),
  detailedDescription: z.string().trim().toLowerCase().max(700),
  reportCommunityIssueImageUrl: z.string().url().optional(),
});

export type ReportCommunityIssueDTO = z.infer<
  typeof communityReportIssueSchema
>;

export const reportCommunityIssueControllers = {
  async createReportCommunityIssue(req: Request, res: Response) {
    const validation = communityReportIssueSchema.safeParse(req.body);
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
      const files = req.file as Express.Multer.File;
      if (!files) {
        return res
          .status(400)
          .json({ success: false, message: "Banner Required" });
      }
      const communityReportIssueBannerUrl = await uploadCloundinary.upload(
        files.buffer,
      );
      const finalData = {
        ...validation.data,
        reportCommunityIssueImageUrl: communityReportIssueBannerUrl,
      };
      const newReport =
        await reportCommunityIssueServices.createReportCommunityIssue(
          finalData,
          userId,
        );

      return res.status(201).json({
        success: true,
        message: "Successfully create report",
        data: newReport,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Create report is unsuccessfully",
        details: error.message,
      });
    }
  },

  async getReportCommunityIssue(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id || (req as any).user?.userId;
      const reports =
        await reportCommunityIssueServices.getReportCommunityIssue(userId);
      return res.status(200).json({
        success: true,
        message: "Successfully fetch data",
        data: reports,
      });
    } catch (error: any) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully fetching data",
        details: error.message,
      });
    }
  },

  async getAllCommunityReportAdmin(req: Request, res: Response) {
    try {
      const getAllCommunityReportData =
        await reportCommunityIssueServices.getAllCommunityReportAdmin();
      return res.status(200).json({
        success: true,
        message: "Successfully fetching report data",
        data: getAllCommunityReportData,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully fetch report data",
        details: error.message,
      });
    }
  },

  async updateCommunityIssueReport(req: Request, res: Response) {
    try {
      const { reportId } = req.params;
      const validReportId = Array.isArray(reportId) ? reportId[0] : reportId;

      if (!validReportId) {
        return res.status(400).json({
          success: false,
          message: "Report ID is required",
        });
      }
      const data: UpdateReportCommunityIssueDTO = req.body;

      const files = req.file as Express.Multer.File;
      if (!files) {
        return res
          .status(400)
          .json({ success: false, message: "Banner is required" });
      }

      const resolutionImageBanner = await uploadCloundinary.upload(
        files.buffer,
      );

      const finalData: UpdateReportCommunityIssueDTO = {
        ...data,
        resolutionImageUrl: resolutionImageBanner as string,
      };
      const newUpdateCommunityReport =
        await reportCommunityIssueServices.updateCommunityIssueReport(
          finalData,
          validReportId,
        );
      return res.status(200).json({
        success: true,
        message: "Successfully update community report",
        data: newUpdateCommunityReport,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully update community report",
        details: error.message,
      });
    }
  },

  async getReportCommunityUpdate(req: Request, res: Response) {
    try {
      const response =
        await reportCommunityIssueServices.getReportCommunityUpdate();
      return res.status(200).json({
        success: true,
        message: "Successfully fetch a community report update data",
        data: response,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully fetch a community report update data",
        details: error.message,
      });
    }
  },

  async getReportCommunityUpdateUser(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id || (req as any).user?.userId;
      const response =
        await reportCommunityIssueServices.getReportCommunityUpdateUser(userId);
      return res.status(200).json({
        success: true,
        message: "Successfully fetch of community report data user ",
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unsuccessfully fetch of community report data user",
      });
    }
  },
};
