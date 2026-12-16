import axios from "axios";
import api from "../api/axios";

export const reportCommunityIssueService = {
  async createReportCommunityIssue(formData: FormData) {
    try {
      const response = await api.post(
        "/community-report-issue/create-community-report-issue",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form/data",
          },
        },
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to create  report",
        );
      }
      throw new Error("An unxepected occurred while creating report");
    }
  },

  async getReportCommunityIssue() {
    try {
      const response = await api.get("/community-report-issue");
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to fetch report data",
        );
      }
      throw new Error("An unxepected occurred while fething report data");
    }
  },

  async getAllCommunityReportAdmin() {
    try {
      const response = await api.get(
        "/community-report-issue/admin/community-report",
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to fetch report data",
        );
      }
      throw new Error("An unxepected occurred while fething report data");
    }
  },

  async updateCommunityIssueReport(formData: FormData, reportId: string) {
    try {
      const response = await api.patch(
        `/community-report-issue/${reportId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message || "Failed to update community report",
        );
      }
      throw new Error(
        "An unxepected error occurred while updating community report",
      );
    }
  },

  async getUpdateCommunityReport() {
    try {
      const response = await api.get("/community-report-issue");
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message ||
            "Failed to fetch community report issue update data",
        );
      }
      throw new Error(
        "An unxepected error occurred while fething community report issue update",
      );
    }
  },

  async getReportCommunityUpdateUser() {
    try {
      const response = await api.get(
        "/community-report-issue/user/community-report",
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.message ||
            "Failed to fetch community report update data user",
        );
      }
      throw new Error(
        "An unxepected error occurred while fething community report update data user ",
      );
    }
  },
};
