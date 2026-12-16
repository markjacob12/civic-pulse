import { useEffect, useState } from "react";
import { X, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../../types/reportCommunityIssue.type";

interface ViewAllCommunityReportUpdateProps {
  reportId?: string | null;
  onClose: () => void;
}

const ViewAllCommunityReportUpdate = ({
  reportId,
  onClose,
}: ViewAllCommunityReportUpdateProps) => {
  const { getAllCommunityReportAdmin } = useReportCommunityIssue();
  const [communityReportIssueData, setCommunityReportIssueData] =
    useState<ReportCommunityIssueApiResponse | null>(null);

  useEffect(() => {
    const fetchCommunityReport = async () => {
      try {
        const response = await getAllCommunityReportAdmin();
        const reportsList = response.data?.data || response.data || response;

        if (Array.isArray(reportsList)) {
          const foundReport = reportsList.find(
            (item: any) => item._id === reportId || item.id === reportId,
          );
          setCommunityReportIssueData(foundReport || null);
        } else {
          setCommunityReportIssueData(reportsList);
        }
      } catch (error) {
        console.error(error);
        throw error;
      }
    };

    if (reportId) {
      fetchCommunityReport();
    }
  }, [reportId]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200/80 w-full max-w-2xl shadow-xl space-y-6 p-6 sm:p-8 relative my-8">
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <span className="text-blue-600 font-extrabold">
                {communityReportIssueData?.reference_code}
              </span>
              <span>•</span>
              <span className="text-slate-800">
                {communityReportIssueData?.assigned_unit}
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 capitalize">
              Ticket Update Details & Progress
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-slate-200/60 text-xs">
          <span className="text-slate-500 font-medium">
            {communityReportIssueData?.created_at
              ? new Date(
                  communityReportIssueData?.created_at,
                ).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })
              : "N/A"}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold">
            <CheckCircle2 size={12} />
            {communityReportIssueData?.status}
          </span>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Maintenance Update Notes
          </h4>
          <div className="text-xs text-slate-600 leading-relaxed bg-slate-50/30 p-4 rounded-2xl border border-slate-200/60 min-h-20">
            {communityReportIssueData?.progress_notes}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <ImageIcon size={14} className="text-slate-500" /> Before & After
            Evidence
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-200/80 text-slate-700 uppercase tracking-wider">
                Before Resolution
              </span>
              <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100 flex items-center justify-center">
                <img
                  src={
                    communityReportIssueData?.report_issue_image_url ??
                    undefined
                  }
                  alt="Before Evidence"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-700 uppercase tracking-wider">
                After / Progress Result
              </span>
              <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100 flex items-center justify-center">
                <img
                  src={
                    communityReportIssueData?.resolution_image_url ?? undefined
                  }
                  alt="After Evidence"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewAllCommunityReportUpdate;
