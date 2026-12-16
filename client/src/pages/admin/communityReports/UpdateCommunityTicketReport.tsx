import { useState } from "react";
import { X, Upload } from "lucide-react";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";

import type { UpdateCommunityReportIssue } from "../../../types/reportCommunityIssue.type";

interface UpdateCommunityTicketReportProps {
  onClose: () => void;
  reportId: string | null;
}

const UpdateCommunityTicketReport = ({
  onClose,
  reportId,
}: UpdateCommunityTicketReportProps) => {
  const { updateCommunityIssueReport } = useReportCommunityIssue();

  const [updateCommunityReport, setUpdateCommunityReport] =
    useState<UpdateCommunityReportIssue>({
      status: "New",
      assignedUnit: "",
      progressNotes: "",
      bannerImagePreview: "",
      baanerImgaFile: null,
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setUpdateCommunityReport((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageDesignPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      setUpdateCommunityReport((prev) => ({
        ...prev,
        baanerImgaFile: null,
        bannerImagePreview: "",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setUpdateCommunityReport((prev) => ({
        ...prev,
        baanerImgaFile: file,
        bannerImagePreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setUpdateCommunityReport((prev) => ({
      ...prev,
      baanerImgaFile: null,
      bannerImagePreview: "",
    }));
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportId) return;

    try {
      const response = await updateCommunityIssueReport(
        updateCommunityReport,
        reportId,
      );
      onClose();
      return response;
    } catch (error) {
      console.error("Error sa pag-update:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200/80 w-full max-w-lg shadow-xl space-y-5 p-6 sm:p-8 relative my-8">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Update Ticket Status & Progress
            </h2>
            <p className="text-xs text-slate-500">
              Update resolution notes, update status, and manage ticket
              attachments.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={(e) => handleUpdate(e)} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Ticket Status
            </label>
            <select
              name="status"
              onChange={handleChange}
              value={updateCommunityReport.status}
              className="w-full py-2.5 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 cursor-pointer text-slate-800"
            >
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Assigned Field / Maintenance Unit
            </label>
            <input
              type="text"
              name="assignedUnit"
              onChange={handleChange}
              value={updateCommunityReport.assignedUnit}
              placeholder="e.g. Engr. D. Santos (Maintenance Unit 2)"
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Maintenance Update / Progress Notes
            </label>
            <textarea
              rows={3}
              name="progressNotes"
              onChange={handleChange}
              value={updateCommunityReport.progressNotes}
              placeholder="Enter recent updates (e.g. Maintenance truck #4 dispatched...)"
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 leading-relaxed resize-none"
            ></textarea>
          </div>

          {!updateCommunityReport.bannerImagePreview ? (
            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl cursor-pointer bg-slate-50 hover:bg-blue-50/50 transition">
              <div className="flex flex-col items-center justify-center p-4 text-center">
                <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm mb-2 text-blue-500">
                  <Upload className="w-5 h-5" strokeWidth={2} />
                </div>
                <p className="text-xs text-slate-700 font-semibold">
                  Click to upload image (Optional)
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  PNG, JPG or GIF
                </p>
              </div>
              <input
                onChange={handleImageDesignPreview}
                type="file"
                accept="image/*"
                className="hidden"
              />
            </label>
          ) : (
            <div className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
              <img
                src={updateCommunityReport.bannerImagePreview}
                alt="Event Preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2.5 right-2.5 p-1.5 bg-rose-600/90 text-white rounded-full shadow hover:bg-rose-700 transition cursor-pointer"
              >
                <X size={14} strokeWidth={2.5} />
              </button>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl transition-colors shadow-sm cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCommunityTicketReport;
