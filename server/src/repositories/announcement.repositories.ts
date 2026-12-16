import { PrismaClient } from "@prisma/client";
import type { AnnouncementDTO } from "../types/announcement.types.js";
const prisma = new PrismaClient();

export const announcementRepositories = {
  async createAnnouncement(data: AnnouncementDTO, userId: string) {
    return await prisma.announcement.create({
      data: {
        announcement_title: data.announcementTitle,
        category: data.category,
        advisory_priority: data.advisoryPriority,
        executive_summary: data.executiveSummary,
        full_article: data.fullArticle,
        cover_banner_url: data.announcementBannerUrl ?? null,
        status: data.status ?? "Published",
        user_id: userId,
      },
    });
  },

  async getAnnouncement() {
    return await prisma.announcement.findMany({
      include: {
        user: {
          select: {
            id: true,
            full_legal_name: true,
            role: true,
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    });
  },

  async deleteAnnouncement(id: string) {
    return await prisma.announcement.delete({
      where: {
        id: id,
      },
    });
  },
};
