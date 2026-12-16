import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../../types/reportCommunityIssue.type";
import ViewAllCommunityReportUpdate from "./ViewAllCommunityReportUpdate";

const ReportCommunityIssueHistory = () => {
  const { getReportCommunityIssue } = useReportCommunityIssue();
  const [reportHistory, setReportHistory] = useState<
    ReportCommunityIssueApiResponse[]
  >([]);
  const [selectReportId, setSelectReprotId] = useState<string | null>();
  const [popUpViewAllCommunity, setPopUpViewAllCommunity] = useState(false);

  useEffect(() => {
    const fetchCommunityReport = async () => {
      try {
        const response = await getReportCommunityIssue();

        setReportHistory(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCommunityReport();
  }, []);

  const handleViewAllUpdateReport = (id: string | null) => {
    setSelectReprotId(id);
    console.log(id);
    setPopUpViewAllCommunity(true);
  };
  return (
    <>
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-slate-900">
          Your Reported Issues History ({reportHistory.length})
        </h2>

        {reportHistory && reportHistory.length > 0 ? (
          reportHistory.map((list, index) => (
            <div
              key={list.id || index}
              className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/30 space-y-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="text-blue-600 font-extrabold">
                    {list.reference_code}
                  </span>
                  <span>•</span>
                  <span className="text-slate-800">{list.issue_category}</span>
                  <span>•</span>
                  <span className="text-slate-400 font-normal">
                    {list?.created_at
                      ? new Date(list.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "N/A"}
                  </span>
                  <span>-</span>
                  <span className="text-slate-400 font-normal">
                    {list?.created_at
                      ? new Date(list.created_at).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })
                      : "N/A"}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 self-start sm:self-auto">
                  {/* Dynamic Main Status Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${
                      list.status === "Resolved"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : list.status === "In Progress"
                          ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                          : list.status === "Under Review" ||
                              list.status === "Reviewing"
                            ? "bg-amber-50 border-amber-200 text-amber-700"
                            : "bg-blue-50 border-blue-200 text-blue-700"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        list.status === "Resolved"
                          ? "bg-emerald-500"
                          : list.status === "In Progress"
                            ? "bg-indigo-500"
                            : list.status === "Under Review" ||
                                list.status === "Reviewing"
                              ? "bg-amber-500"
                              : "bg-blue-500"
                      }`}
                    ></span>
                    {list.status}
                  </span>

                  {/* Action or Awaiting State */}
                  {list.status === "New" ? (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100/80 border border-slate-200 text-slate-500 text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse"></span>
                      Awaiting Review
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleViewAllUpdateReport(list.id ?? null)}
                      title="View Full Details & Updates"
                      className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Eye size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 capitalize">
                  {list.report_title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed capitalize">
                  {list.detailed_description}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 space-y-2">
            <p className="text-xs font-bold text-slate-600">
              No reported issues found
            </p>
            <p className="text-[11px] text-slate-400">
              Any community incidents or complaints you file will show up here.
            </p>
          </div>
        )}
        {popUpViewAllCommunity && (
          <ViewAllCommunityReportUpdate
            reportId={selectReportId}
            onClose={() => setPopUpViewAllCommunity(false)}
          />
        )}
      </div>
    </>
  );
};

export default ReportCommunityIssueHistory;
