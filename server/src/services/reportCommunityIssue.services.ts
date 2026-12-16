import { reportCommunityIssueRepositories } from "../repositories/reportCommunityIssue.repositories.js";
import type { ReportCommunityIssueDTO } from "../types/reportCommunityIssue.type.js";
import type { UpdateReportCommunityIssueDTO } from "../types/reportCommunityIssue.type.js";

export const reportCommunityIssueServices = {
  async createReportCommunityIssue(
    data: ReportCommunityIssueDTO,
    userId: string,
  ) {
    try {
      return await reportCommunityIssueRepositories.createReportCommunityIssue(
        data,
        userId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getReportCommunityIssue(userId: string) {
    try {
      return await reportCommunityIssueRepositories.getReportCommunityIssue(
        userId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getAllCommunityReportAdmin() {
    try {
      return await reportCommunityIssueRepositories.getAllCommunityReportAdmin();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async updateCommunityIssueReport(
    data: UpdateReportCommunityIssueDTO,
    reportId: string | null,
  ) {
    try {
      return await reportCommunityIssueRepositories.updateCommunityIssueReport(
        data,
        reportId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getReportCommunityUpdate() {
    try {
      return await reportCommunityIssueRepositories.getReportCommunityUpdate();
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getReportCommunityUpdateUser(userId: string) {
    try {
      return await reportCommunityIssueRepositories.getReportCommunityUpdateUser(
        userId,
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
