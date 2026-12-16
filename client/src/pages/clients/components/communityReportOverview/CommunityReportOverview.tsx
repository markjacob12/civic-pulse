import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ReportCommunityIssueApiResponse } from "../../../../types/reportCommunityIssue.type";
import { useReportCommunityIssue } from "../../../../hooks/useReportCommunityIssue.hook";
import { Link } from "react-router-dom";

const CommunityReportOverview = () => {
  const { getReportCommunityUpdateUser } = useReportCommunityIssue();
  const [communityReportOverViewData, setCommunityReportOverViewData] =
    useState<ReportCommunityIssueApiResponse[]>([]);

  useEffect(() => {
    const fetchCommunityReportData = async () => {
      try {
        const response = await getReportCommunityUpdateUser();
        setCommunityReportOverViewData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCommunityReportData();
  }, []);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          Your Submitted Incident Reports
        </h3>
        <Link
          to="/report-community-issue" /* Palitan mo ng tamang route path ng full report history page mo */
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
        >
          View All <ArrowRight size={13} />
        </Link>
      </div>

      <div className="space-y-2.5">
        {communityReportOverViewData &&
        communityReportOverViewData.length > 0 ? (
          communityReportOverViewData.map((list, index) => (
            <div
              key={list.id || index}
              className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/70 bg-slate-50/50 hover:bg-slate-50 transition-colors gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xs font-extrabold text-blue-600 tracking-tight shrink-0">
                  {list.reference_code}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-slate-700 truncate capitalize">
                  {list.report_title}
                </span>
              </div>

              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-wider shrink-0 uppercase border ${
                  list.status === "Resolved"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : list.status === "In Progress"
                      ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                      : list.status === "Reviewing"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-blue-50 text-blue-700 border-blue-200"
                }`}
              >
                {list.status}
              </span>
            </div>
          ))
        ) : (
          <div className="py-8 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              No submitted incident reports yet.
            </p>
            <p className="text-[11px] text-slate-400">
              Your reported community issues will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityReportOverview;
