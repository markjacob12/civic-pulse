import { useEffect, useState } from "react";
import { HelpCircle } from "lucide-react";
import { useReportCommunityIssue } from "../../../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../../../types/reportCommunityIssue.type";

const OpenIncidentReportsCard = () => {
  const { getAllCommunityReportAdmin } = useReportCommunityIssue();
  const [communityIssueReportData, setCommunityIssueReportData] = useState<
    ReportCommunityIssueApiResponse[]
  >([]);

  useEffect(() => {
    const fetchCommunityReport = async () => {
      try {
        const respond = await getAllCommunityReportAdmin();
        setCommunityIssueReportData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCommunityReport();
  }, []);

  const reslovedCommunityReport = communityIssueReportData.filter(
    (list) => list.status === "Resolved",
  );
  return (
    <>
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Open Incident Reports
          </span>
          <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100">
            <HelpCircle size={18} />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-slate-900">
            {communityIssueReportData.length}
          </span>
          <span className="px-3 py-1 text-[11px] font-extrabold text-amber-700 bg-amber-50 rounded-lg border border-amber-200/60 shadow-2xs">
            {reslovedCommunityReport.length} Resolved
          </span>
        </div>
      </div>
    </>
  );
};

export default OpenIncidentReportsCard;
