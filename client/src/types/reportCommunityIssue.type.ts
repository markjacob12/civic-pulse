export interface CommunityReprotUser {
  id?: string;
  full_legal_name: string;
  mobile_number: string;
  neighborhood_sector: string;
}

export interface ReportCommunityIssueType {
  id?: string;
  issueCategory: string;
  reportTitle: string;
  landMark: string;
  status?: string;
  detailedDescription: string;
  bannerImagePreview: string | null;
  bannerImageFile: File | null;
}

export interface ReportCommunityIssueApiResponse {
  created_at: any;
  id?: string;
  user_id: string;
  reference_code: string;
  issue_category: string;
  report_title: string;
  land_mark: string;
  detailed_description: string;
  status: string;
  report_issue_image_url: string | null;
  assigned_unit: string;
  progress_notes: string;
  resolution_image_url: string | null;
  users?: CommunityReprotUser;
}

export interface UpdateCommunityReportIssue {
  status?: string;
  assignedUnit: string;
  progressNotes: string;
  bannerImagePreview: string | null;
  baanerImgaFile: File | null;
}
