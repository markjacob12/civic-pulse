export interface AnnouncementUser {
  id?: string;
  full_legal_name: string;
  role: string;
  email_address?: string;
}

export interface AnnouncementType {
  id?: string;
  announcementTitle: string;
  category: string;
  advisoryPriority: string;
  executiveSummary: string;
  fullArticle: string;
  bannerImagePreview: string | null;
  bannerImageFile: File | null;
  status?: string;
}

export interface AnnouncementResponseApi {
  id: string;
  announcement_title: string;
  category: string;
  advisory_priority: string;
  executive_summary: string;
  full_article: string;
  cover_banner_url: string | null;
  status: string;
  created_at: string;
  user?: AnnouncementUser;
}
