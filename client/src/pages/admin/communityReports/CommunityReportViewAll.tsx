import {
  X,
  MapPin,
  Calendar,
  User,
  Tag,
  Image as ImageIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import UpdateCommunityTicketReport from "./UpdateCommunityTicketReport";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";
import type { ReportCommunityIssueApiResponse } from "../../../types/reportCommunityIssue.type";
import CommunityReportsEvidence from "./CommunityReportsEvidence";

interface CommunityReportViewAllProps {
  onClose: () => void;
  reportId: string | null;
}

const CommunityReportDetailModal = ({
  onClose,
  reportId,
}: CommunityReportViewAllProps) => {
  const { getAllCommunityReportAdmin } = useReportCommunityIssue();
  const [selcetReportId, setSelectReport] = useState<string | null>(null);
  const [updateReportPopUp, setUpdateReportPopUp] = useState(false);
  const [communityReportData, setCommunityReportData] =
    useState<ReportCommunityIssueApiResponse | null>(null);

  useEffect(() => {
    const fetchCommunityReport = async () => {
      try {
        const respond = await getAllCommunityReportAdmin();
        const reportsList = respond.data?.data || respond.data || respond;

        if (Array.isArray(reportsList)) {
          const foundReport = reportsList.find(
            (item: any) => item._id === reportId || item.id === reportId,
          );
          setCommunityReportData(foundReport || null);
        } else {
          setCommunityReportData(reportsList);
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

  const handleUpdateTicket = (id: string | null) => {
    setSelectReport(id);
    setUpdateReportPopUp(true);
  };
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 overflow-y-auto">
        <div className="bg-white rounded-3xl border border-slate-200/80 w-full max-w-2xl shadow-xl space-y-6 p-6 sm:p-8 relative my-8">
          <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <span className="text-blue-600 font-extrabold">
                  {communityReportData?.reference_code}
                </span>
                <span>•</span>
                <span className="text-slate-800">
                  {communityReportData?.issue_category}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 capitalize">
                {communityReportData?.report_title}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-200/60 text-xs text-slate-600">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User size={14} className="text-slate-400" />
                <span className="font-semibold text-slate-900 capitalize">
                  {communityReportData?.users?.full_legal_name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-slate-400" />
                <span className="capitalize">
                  {communityReportData?.users?.neighborhood_sector}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-slate-400" />
                <span>
                  {communityReportData?.created_at
                    ? new Date(
                        communityReportData?.created_at,
                      ).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })
                    : "N/A"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Tag size={14} className="text-slate-400" />
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 border border-slate-200 text-slate-700">
                  {communityReportData?.status}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Report Description
            </h4>
            <div className="text-xs text-slate-600 leading-relaxed bg-slate-50/30 p-4 rounded-2xl border border-slate-200/60 min-h-17.5 capitalize">
              {communityReportData?.detailed_description}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <ImageIcon size={14} className="text-slate-500" /> Attached
              Evidence
            </h4>
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100 aspect-video flex items-center justify-center">
              <img
                src={
                  communityReportData?.report_issue_image_url ||
                  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&fit=crop"
                }
                alt="Report Attachment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs text-slate-700 space-y-1">
            <span className="font-bold text-blue-900">Maintenance Update:</span>
            <p className="text-slate-600">{/* Maintenance update notes */}</p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
            {(communityReportData?.status || "")?.toLocaleLowerCase() !==
            "resolved" ? (
              <button
                type="button"
                onClick={() =>
                  handleUpdateTicket(communityReportData?.id ?? null)
                }
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer shadow-sm"
              >
                Update Ticket
              </button>
            ) : null}
          </div>
        </div>
        {updateReportPopUp && (
          <UpdateCommunityTicketReport
            onClose={() => setUpdateReportPopUp(false)}
            reportId={selcetReportId}
          />
        )}
        {(communityReportData?.status || "").toLowerCase() === "resolved" && (
          <div className="w-full max-w-2xl mt-8 lg:mt-0 lg:ml-12 shrink-0">
            <CommunityReportsEvidence reportId={selcetReportId} />
          </div>
        )}
      </div>
    </>
  );
};

export default CommunityReportDetailModal;
