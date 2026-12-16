export interface AnnouncementDTO {
  id?: string;
  announcementTitle: string;
  category: string;
  advisoryPriority: string;
  executiveSummary: string;
  fullArticle: string;
  announcementBannerUrl?: string | null;
  status?: string;
}
