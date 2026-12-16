export interface ReportCommunityIssueDTO {
  id?: string;
  referenceCode?: string;
  issueCategory: string;
  reportTitle: string;
  landMark: string;
  status?: string;
  detailedDescription: string;
  reportCommunityIssueImageUrl?: string | null;
}

export interface UpdateReportCommunityIssueDTO {
  status?: string;
  assignedUnit: string;
  progressNotes: string;
  resolutionImageUrl: string | null;
}
