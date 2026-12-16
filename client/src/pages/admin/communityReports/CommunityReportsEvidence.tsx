import { useEffect, useState } from "react";
import { Camera, CheckCircle2 } from "lucide-react";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../../types/reportCommunityIssue.type";

interface CommunityReportsEvidence {
  reportId: string | null;
}
const CommunityReportsEvidence = ({ reportId }: CommunityReportsEvidence) => {
  const { getAllCommunityReportAdmin } = useReportCommunityIssue();
  const [communityUpdateReportData, setCommunityUpdateReportData] =
    useState<ReportCommunityIssueApiResponse | null>(null);

  useEffect(() => {
    const fetchUpdateCommunityReport = async () => {
      try {
        const respond = await getAllCommunityReportAdmin();
        const updateReportList = respond.data?.data || respond.data || respond;
        console.log(respond);
        if (Array.isArray(updateReportList)) {
          const foundUpdateReport = updateReportList.find(
            (list: any) => list._id === reportId || list.id === reportId,
          );
          setCommunityUpdateReportData(foundUpdateReport);
        } else {
          setCommunityUpdateReportData(updateReportList);
        }
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    if (reportId) {
      fetchUpdateCommunityReport();
    }
  }, [reportId]);

  return (
    <section className="w-full bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 shrink-0">
            <Camera size={18} />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
              Resolution Evidence
            </h3>
            <p className="text-xs text-slate-500 truncate">
              {communityUpdateReportData?.assigned_unit}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase tracking-wider w-fit shrink-0">
          <CheckCircle2 size={12} />
          <span>{communityUpdateReportData?.status}</span>
        </span>
      </div>

      <article className="rounded-2xl border border-slate-200/80 bg-slate-50/50 overflow-hidden flex flex-col justify-between">
        <div>
          <div className="relative h-52 w-full bg-slate-100 border-b border-slate-200/70 overflow-hidden">
            {communityUpdateReportData?.resolution_image_url ? (
              <img
                src={communityUpdateReportData.resolution_image_url}
                alt="Resolution Evidence"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-slate-400">
                <Camera size={22} />
                <span className="text-xs font-medium">No Evidence Photo</span>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Resolution Notes
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {communityUpdateReportData?.progress_notes}
            </p>
          </div>
        </div>

        <div className="px-4 sm:px-5 py-3 bg-white border-t border-slate-200/70 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-500 truncate">
            {communityUpdateReportData?.assigned_unit}
          </span>
        </div>
      </article>
    </section>
  );
};

export default CommunityReportsEvidence;
