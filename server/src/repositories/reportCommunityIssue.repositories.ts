import { issue_status, PrismaClient } from "@prisma/client";
import type { ReportCommunityIssueDTO } from "../types/reportCommunityIssue.type.js";
import type { UpdateReportCommunityIssueDTO } from "../types/reportCommunityIssue.type.js";

const prisma = new PrismaClient();

export const reportCommunityIssueRepositories = {
  async createReportCommunityIssue(
    data: ReportCommunityIssueDTO,
    userId: string,
  ) {
    const userReportCount = await prisma.report_community_issue.count({
      where: {
        user_id: userId,
      },
    });

    const currentYear = new Date().getFullYear();
    const generatedRefCode = `REP-${currentYear}-${String(userReportCount + 1).padStart(3, "0")}`;
    return await prisma.report_community_issue.create({
      data: {
        issue_category: data.issueCategory,
        reference_code: data.referenceCode || generatedRefCode,
        report_title: data.reportTitle,
        land_mark: data.landMark,
        status: issue_status.New,
        detailed_description: data.detailedDescription,
        report_issue_image_url: data.reportCommunityIssueImageUrl ?? null,
        user_id: userId,
      },
    });
  },

  async getReportCommunityIssue(userId: string) {
    return await prisma.report_community_issue.findMany({
      where: {
        user_id: userId,
      },
      orderBy: {
        created_at: "desc",
      },
    });
  },

  async getAllCommunityReportAdmin() {
    return await prisma.report_community_issue.findMany({
      include: {
        users: {
          select: {
            id: true,
            full_legal_name: true,
            mobile_number: true,
            neighborhood_sector: true,
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    });
  },

  async updateCommunityIssueReport(
    data: UpdateReportCommunityIssueDTO,
    reportId: string | null,
  ) {
    if (!reportId) return;

    return await prisma.report_community_issue.update({
      where: { id: reportId },
      data: {
        ...(data.status && { status: data.status as issue_status }),
        assigned_unit: data.assignedUnit,
        progress_notes: data.progressNotes,
        resolution_image_url: data.resolutionImageUrl ?? null,
      },
    });
  },

  async getReportCommunityUpdate() {
    return await prisma.report_community_issue.findMany();
  },

  async getReportCommunityUpdateUser(userId: string) {
    return await prisma.report_community_issue.findMany({
      where: { user_id: userId },
      orderBy: { created_at: "desc" },
    });
  },
};
