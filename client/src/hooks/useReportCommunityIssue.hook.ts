import { reportCommunityIssueService } from "../services/reportCommunityIssue.service";
import type { ReportCommunityIssueType } from "../types/reportCommunityIssue.type";
import type { UpdateCommunityReportIssue } from "../types/reportCommunityIssue.type";

export const useReportCommunityIssue = () => {
  const createReportCommunityIssue = async (data: ReportCommunityIssueType) => {
    try {
      const formData = new FormData();
      const textFileds = {
        issueCategory: data.issueCategory,
        reportTitle: data.reportTitle,
        landMark: data.landMark,
        detailedDescription: data.detailedDescription,
      };

      Object.entries(textFileds).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (data.bannerImageFile) {
        formData.append("bannerImageFile", data.bannerImageFile);
      }

      const response =
        await reportCommunityIssueService.createReportCommunityIssue(formData);
      return response.data;
    } catch (error) {
      console.error("Failed to create report", error);
      throw error;
    }
  };

  const getReportCommunityIssue = async () => {
    try {
      const response =
        await reportCommunityIssueService.getReportCommunityIssue();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch report data ", error);
      throw error;
    }
  };

  const getAllCommunityReportAdmin = async () => {
    try {
      const response =
        await reportCommunityIssueService.getAllCommunityReportAdmin();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch report data", error);
      throw error;
    }
  };

  const updateCommunityIssueReport = async (
    data: UpdateCommunityReportIssue,
    reportId: string | null,
  ) => {
    try {
      const formData = new FormData();

      const textFields = {
        status: data.status,
        assignedUnit: data.assignedUnit,
        progressNotes: data.progressNotes,
      };

      Object.entries(textFields).forEach(([key, value]) => {
        formData.append(key, value as string);
      });

      if (data.baanerImgaFile) {
        formData.append("bannerImageFile", data.baanerImgaFile);
      }

      const response =
        await reportCommunityIssueService.updateCommunityIssueReport(
          formData,
          reportId as string,
        );

      return response.data;
    } catch (error) {
      console.error("Failed to update a community report issue");
      throw error;
    }
  };

  const getUpdateCommunityReport = async () => {
    try {
      const response =
        await reportCommunityIssueService.getUpdateCommunityReport();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch a community report issue data");
      throw error;
    }
  };

  const getReportCommunityUpdateUser = async () => {
    try {
      const response =
        await reportCommunityIssueService.getReportCommunityUpdateUser();
      return response.data;
    } catch (error) {
      console.error("Failed to fetch community report update data user");
      throw error;
    }
  };
  return {
    createReportCommunityIssue,
    getReportCommunityIssue,
    getAllCommunityReportAdmin,
    updateCommunityIssueReport,
    getUpdateCommunityReport,
    getReportCommunityUpdateUser,
  };
};
