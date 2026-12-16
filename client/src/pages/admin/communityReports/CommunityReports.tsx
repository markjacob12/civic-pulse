import { useEffect, useState } from "react";
import { Eye, Trash2, Search } from "lucide-react";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../../types/reportCommunityIssue.type";
import CommunityReportViewAll from "./CommunityReportViewAll";

const CommunityReports = () => {
  const { getAllCommunityReportAdmin } = useReportCommunityIssue();
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [viewAllReports, setViewAllReports] = useState(false);
  const [communityReportData, setCommunityReportData] = useState<
    ReportCommunityIssueApiResponse[]
  >([]);

  useEffect(() => {
    const fetchCommunityReport = async () => {
      try {
        const response = await getAllCommunityReportAdmin();
        setCommunityReportData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCommunityReport();
  }, []);

  const handleViewAll = (id: string | undefined) => {
    if (!id) return;
    setSelectedReportId(id);
    setViewAllReports(true);
  };
  return (
    <>
      <div className="p-6 md:p-8 bg-slate-50 min-h-screen space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Citizen Incident & Hazard Reports Intake
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Dispatch municipal teams for road obstructions, drainage flooding,
              and sanitation issues.
            </p>
          </div>
          <div className="self-start md:self-auto bg-amber-50 border border-amber-200 text-amber-700 font-semibold px-4 py-1.5 rounded-full text-xs">
            {communityReportData.length} Active Filed Tickets
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:flex-1">
            <input
              type="text"
              placeholder="Search by ticket ID, hazard, location, or reporter..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
            <Search
              className="absolute left-3.5 top-3 text-slate-400"
              size={18}
            />
          </div>
          <select className="w-full md:w-56 py-2.5 px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none cursor-pointer">
            <option value="">All Ticket Statuses</option>
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-225">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                <th className="py-4 px-6">Ticket ID & Category</th>
                <th className="py-4 px-6">Incident Title</th>
                <th className="py-4 px-6">Location</th>
                <th className="py-4 px-6">Reporter</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
              {communityReportData && communityReportData.length > 0 ? (
                communityReportData.map((list, index) => {
                  const isNew = list.status?.toLowerCase() === "new";

                  const statusLower = (list.status || "").toLowerCase();
                  const statusStyle =
                    statusLower.includes("resolved") ||
                    statusLower.includes("completed")
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                      : statusLower.includes("progress") ||
                          statusLower.includes("pending")
                        ? "bg-amber-50 text-amber-700 border-amber-200/70"
                        : statusLower.includes("new")
                          ? "bg-blue-50 text-blue-700 border-blue-200/70"
                          : "bg-slate-100 text-slate-600 border-slate-200/80";

                  return (
                    <tr
                      key={list.id || index}
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      {/* Ticket ID & Category */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-slate-800">
                            {list.reference_code}
                          </span>
                          {isNew && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-blue-50 text-blue-600 border border-blue-200/70">
                              New
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-blue-600 font-medium mt-0.5 capitalize">
                          {list.issue_category}
                        </div>
                      </td>

                      <td className="py-4 px-6 max-w-xs">
                        <div className="font-semibold text-slate-800 truncate capitalize">
                          {list.report_title}
                        </div>
                        <div className="text-slate-400 text-[11px] truncate capitalize mt-0.5">
                          {list.detailed_description}
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-500 capitalize">
                        {list.land_mark}
                      </td>

                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-medium text-slate-800 capitalize">
                          {list.users?.full_legal_name}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {list.users?.mobile_number}
                        </div>
                      </td>

                      <td className="py-4 px-6 whitespace-nowrap">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[11px] font-medium border capitalize ${statusStyle}`}
                        >
                          {list.status}
                        </span>
                      </td>

                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleViewAll(list.id)}
                            title="View Details"
                            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            title="Delete Ticket"
                            className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No community reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {viewAllReports && (
          <CommunityReportViewAll
            onClose={() => setViewAllReports(false)}
            reportId={selectedReportId}
          />
        )}
      </div>
    </>
  );
};

export default CommunityReports;
