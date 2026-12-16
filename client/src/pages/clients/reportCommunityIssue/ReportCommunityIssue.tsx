import { useEffect, useState } from "react";
import {
  HelpCircle,
  MapPin,
  Camera,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAuthActions } from "../../../hooks/useAuth.hook";
import { useReportCommunityIssue } from "../../../hooks/useReportCommunityIssue.hook";
import type { CurrentUserDataApiResponse } from "../../../types/auth.types";
import type { ReportCommunityIssueType } from "../../../types/reportCommunityIssue.type";
import ReportCommunityIssueHistory from "./ReportCommunityIssueHistory";

const ReportCommunityIssue = () => {
  const { getCurrentUser } = useAuthActions();
  const { createReportCommunityIssue } = useReportCommunityIssue();
  const [currentUserData, setCurrentUserData] =
    useState<CurrentUserDataApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUserData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCurrentUser();
  }, []);

  const [reportCommunityIssue, setReportCommunityIssue] =
    useState<ReportCommunityIssueType>({
      issueCategory: "",
      reportTitle: "",
      landMark: "",
      detailedDescription: "",
      bannerImagePreview: "",
      bannerImageFile: null,
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    e.preventDefault();
    const { name, value } = e.target;
    setReportCommunityIssue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImgaeDesignPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      setReportCommunityIssue((prev) => ({
        ...prev,
        bannerImageFile: null,
        bannerImagePreview: "",
      }));
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setReportCommunityIssue((prev) => ({
        ...prev,
        bannerImageFile: file,
        bannerImagePreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !reportCommunityIssue.issueCategory &&
      !reportCommunityIssue.reportTitle &&
      !reportCommunityIssue.landMark
    ) {
      setIsError(true);
      setTimeout(() => {
        setIsError(false);
      }, 4000);
      return;
    }

    setIsLoading(true);
    try {
      await createReportCommunityIssue(reportCommunityIssue);
      setIsSuccess(true);
      setReportCommunityIssue({
        issueCategory: "",
        reportTitle: "",
        landMark: "",
        detailedDescription: "",
        bannerImagePreview: "",
        bannerImageFile: null,
      });
      setTimeout(() => {
        setIsSuccess(false);
      }, 4000);
    } catch (error) {
      console.error(error);
      setIsError(true);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <div className="max-w-5xl mx-auto space-y-8 pb-12 mt-5">
        <div className="bg-[#0b1329] text-white rounded-3xl p-8 sm:p-10 shadow-lg space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-700/50 text-blue-300 text-xs font-semibold">
            <HelpCircle size={14} />
            <span>Citizen Incident & Hazard Reporting</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Report a Community Issue
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Report blocked drainage culverts, damaged roads, broken
            streetlights, or sanitation concerns. Our public works dispatch team
            reviews reports 24/7.
          </p>
        </div>

        {isSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
              <CheckCircle2 size={14} />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-emerald-900">
                Report Submitted Successfully
              </h4>
              <p className="text-xs text-emerald-700">
                Your incident report has been dispatched to the municipal crew.
                You can track its status in your history log below.
              </p>
            </div>
          </div>
        )}

        {isError && (
          <div className="p-4 rounded-2xl bg-red-50/80 border border-red-200/80 flex items-start gap-3 shadow-2xs">
            <div className="w-6 h-6 rounded-xl bg-red-100 border border-red-200/60 flex items-center justify-center text-red-600 shrink-0 mt-0.5">
              <AlertCircle size={15} />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-red-900 tracking-tight">
                Submission Failed
              </h4>
              <p className="text-xs text-red-700/90 leading-relaxed">
                Please check all required fields and try submitting your report
                again.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Incident Details
              </h2>
              <p className="text-xs text-slate-500">
                Provide exact details to expedite dispatch of municipal crews.
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                ISSUE CATEGORY <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2">
                <select
                  name="issueCategory"
                  onChange={handleChange}
                  value={reportCommunityIssue.issueCategory}
                  className="w-full px-4 py-3 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-slate-800 transition cursor-pointer"
                >
                  <option value="" disabled>
                    Select an issue category...
                  </option>
                  <option value="Flooding">Flooding</option>
                  <option value="Road">Road</option>
                  <option value="Streetlight">Streetlight</option>
                  <option value="Garbage">Garbage</option>
                  <option value="Public Safety">Public Safety</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                REPORT TITLE / HEADLINE <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="reportTitle"
                onChange={handleChange}
                value={reportCommunityIssue.reportTitle}
                placeholder="e.g. Flooded roadway near school crosswalk"
                className="w-full px-4 py-3 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-slate-800 placeholder-slate-400 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                PRECISE LOCATION OR NEAREST LANDMARK{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  name="landMark"
                  onChange={handleChange}
                  value={reportCommunityIssue.landMark}
                  placeholder="e.g. Corner 4th St & Maple Drive, in front of Lot 18"
                  className="w-full pl-10 pr-4 py-3 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-slate-800 placeholder-slate-400 transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                DETAILED DESCRIPTION <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                onChange={handleChange}
                name="detailedDescription"
                value={reportCommunityIssue.detailedDescription}
                placeholder="Describe the severity, depth of water, road obstruction, or risk to residents..."
                className="w-full p-4 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-slate-800 placeholder-slate-400 transition resize-y"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                ATTACH PHOTOS (OPTIONAL)
              </label>

              <input
                type="file"
                id="community-issue-photo"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleImgaeDesignPreview}
                className="hidden"
              />

              {!reportCommunityIssue.bannerImagePreview ? (
                <label
                  htmlFor="community-issue-photo"
                  className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50/40 hover:bg-slate-50 transition flex flex-col items-center justify-center space-y-3 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-400 shadow-2xs">
                    <Camera size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-700">
                      Click or tap to capture/upload field photos
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium">
                      Supports JPG, PNG up to 10MB
                    </p>
                  </div>
                  <span className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 shadow-2xs transition inline-block">
                    Simulate Camera Capture
                  </span>
                </label>
              ) : (
                <div className="relative rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 p-2 flex flex-col items-center justify-center">
                  <img
                    src={reportCommunityIssue.bannerImagePreview}
                    alt="Report field preview"
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="flex gap-2 mt-3 w-full justify-end">
                    <label
                      htmlFor="community-issue-photo"
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer transition"
                    >
                      Change Photo
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setReportCommunityIssue((prev) => ({
                          ...prev,
                          bannerImageFile: null,
                          bannerImagePreview: "",
                        }))
                      }
                      className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <label className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                REPORTER CONTACT INFORMATION
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Name:
                  </p>
                  <p className="text-xs font-bold text-slate-800 capitalize">
                    {currentUserData?.full_legal_name}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Email:
                  </p>
                  <p className="text-xs font-bold text-slate-800 break-all">
                    {currentUserData?.email_address}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Phone:
                  </p>
                  <p className="text-xs font-bold text-slate-800">
                    {currentUserData?.mobile_number}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition shadow-sm cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span>Submitting Report...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>SUBMIT REPORT</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
        <div className="w-full">
          <ReportCommunityIssueHistory />
        </div>
      </div>
    </>
  );
};

export default ReportCommunityIssue;
