import { useEffect, useState } from "react";
import { useReportCommunityIssue } from "../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../types/reportCommunityIssue.type";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

const RecentCitizeHazardReports = () => {
  const { getAllCommunityReportAdmin } = useReportCommunityIssue();
  const [communityReportData, setCommunityReportData] = useState<
    ReportCommunityIssueApiResponse[]
  >([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await getAllCommunityReportAdmin();
        setCommunityReportData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetch();
  }, []);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Citizen Hazard Reports
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            ({communityReportData.length}) Community Reports Count
          </p>
        </div>
        <Link
          to="/communityReports"
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
        >
          <span>All Reports</span>
          <span>→</span>
        </Link>
      </div>

      {communityReportData && communityReportData.length > 0 ? (
        <div className="space-y-2.5">
          {communityReportData.map((list, index) => {
            const statusLower = (list.status || "").toLowerCase();
            const statusStyle =
              statusLower.includes("resolved") ||
              statusLower.includes("completed") ||
              statusLower.includes("approved")
                ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                : statusLower.includes("progress") ||
                    statusLower.includes("pending") ||
                    statusLower.includes("review")
                  ? "bg-amber-50 text-amber-700 border-amber-200/70"
                  : statusLower.includes("new")
                    ? "bg-blue-50 text-blue-700 border-blue-200/70"
                    : statusLower.includes("rejected") ||
                        statusLower.includes("closed") ||
                        statusLower.includes("cancelled")
                      ? "bg-rose-50 text-rose-700 border-rose-200/70"
                      : "bg-slate-100 text-slate-600 border-slate-200/80";

            return (
              <div
                key={list.id || index}
                className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/40 hover:bg-slate-50 hover:border-slate-300/80 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-800 truncate">
                    {list.reference_code}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 capitalize ${statusStyle}`}
                  >
                    {list.status || "Pending"}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-800 truncate capitalize">
                    {list.report_title}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium truncate capitalize">
                    {list.land_mark}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 bg-slate-100 border border-slate-200 text-slate-400 rounded-2xl mx-auto flex items-center justify-center">
            <FileText size={22} />
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-800">
              No Reports Found
            </h3>
            <p className="text-xs text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
              There are no incident or hazard reports filed yet. Submitted
              reports will appear here for tracking and review.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentCitizeHazardReports;
