import { useState } from "react";
import { Link } from "react-router-dom";
import type { AnnouncementType } from "../../../types/announcement.type";
import { useAnnouncement } from "../../../hooks/useAnnouncement.hook";
import {
  ArrowLeft,
  Save,
  Send,
  ChevronDown,
  Camera,
  Check,
  X,
} from "lucide-react";

const AnnouncementForm = () => {
  const { createAnnouncement } = useAnnouncement();
  const [isLoading, isSetLoading] = useState(false);
  const [isSuccess, setSuccessMessage] = useState(false);
  const [isError, setError] = useState(false);
  const [announcementData, setAnnouncementData] = useState<AnnouncementType>({
    announcementTitle: "",
    category: "",
    advisoryPriority: "",
    executiveSummary: "",
    fullArticle: "",
    bannerImagePreview: "",
    bannerImageFile: null,
  });

  // ─────────────────────────────────────────
  //          HANDLE FORM INPUT CHANGES
  // ─────────────────────────────────────────

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setAnnouncementData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ─────────────────────────────────────────
  // ─────────────────────────────────────────
  //          HANDLE BANNER IMAGE UPLOAD
  // ─────────────────────────────────────────
  // ─────────────────────────────────────────
  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      setAnnouncementData((prev) => ({
        ...prev,
        bannerImageFile: null,
        bannerImagePreview: "",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAnnouncementData((prev) => ({
        ...prev,
        bannerImageFile: file,
        bannerImagePreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  // ─────────────────────────────────────────
  //          CREATE NEW ANNOUNCEMENT
  // ─────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(false);
    setError(false);
    if (
      !announcementData.announcementTitle &&
      !announcementData.category &&
      !announcementData.advisoryPriority
    ) {
      setError(true);
      setTimeout(() => {
        setError(false);
      }, 4000);
      return;
    }
    isSetLoading(true);
    try {
      await createAnnouncement(announcementData);
      setSuccessMessage(true);
      setAnnouncementData({
        announcementTitle: "",
        category: "",
        advisoryPriority: "",
        executiveSummary: "",
        fullArticle: "",
        bannerImagePreview: "",
        bannerImageFile: null,
      });
      setTimeout(() => {
        setSuccessMessage(false);
      }, 4000);
    } catch (error) {
      console.error(error);
      setError(true);
    } finally {
      isSetLoading(false);
    }
  };
  return (
    <div className="p-8 space-y-6 bg-slate-50/50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-4xl mx-auto">
        <Link
          to="/announcements"
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition self-start"
        >
          <ArrowLeft size={16} />
          <span>Back to Announcements</span>
        </Link>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition">
            <Save size={15} className="text-slate-500" />
            <span>Save Draft</span>
          </button>
          <button
            type="submit"
            form="announcement-form"
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isLoading ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin text-white"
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
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <Send size={15} />
                <span>Publish Immediately</span>
              </>
            )}
          </button>
        </div>
      </div>

      <form id="announcement-form" onSubmit={handleSubmit}>
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Create Community Announcement
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Craft a civic advisory or general notice for distribution to the
              resident directory.
            </p>
          </div>

          {isSuccess && (
            <div className="mt-4 flex items-center space-x-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 shadow-sm transition-all animate-fade-in">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white shrink-0">
                <Check size={18} />
              </span>
              <div>
                <h3 className="text-xs font-bold">
                  Announcement Published Successfully!
                </h3>
                <p className="mt-0.5 text-[11px] text-emerald-700">
                  Your advisory has been successfully broadcasted to the
                  community network.
                </p>
              </div>
            </div>
          )}

          {isError && (
            <div className="mt-4 flex items-center space-x-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800 shadow-sm transition-all animate-fade-in">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white shrink-0">
                <X size={18} />
              </span>
              <div>
                <h3 className="text-xs font-bold">Publication Failed!</h3>
                <p className="mt-0.5 text-[11px] text-rose-700">
                  Please complete all required fields before broadcasting your
                  advisory.
                </p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Announcement Title *
            </label>
            <input
              type="text"
              name="announcementTitle"
              onChange={handleChange}
              value={announcementData.announcementTitle}
              placeholder="e.g. Schedule of Annual Drainage De-Siltation and Floodway Maintenance"
              className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Category
              </label>
              <div className="relative">
                <select
                  onChange={handleChange}
                  name="category"
                  value={announcementData.category}
                  className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition appearance-none cursor-pointer pr-10"
                >
                  <option value="">Select a category</option>
                  <option value="Community">Community</option>
                  <option value="Health">Health</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Government">Government</option>
                  <option value="Education">Education</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Advisory Priority
              </label>
              <div className="relative">
                <select
                  onChange={handleChange}
                  name="advisoryPriority"
                  value={announcementData.advisoryPriority}
                  className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition appearance-none cursor-pointer pr-10"
                >
                  <option value="">Select a Priority</option>
                  <option value="Normal Priority">Normal Priority</option>
                  <option value="Important Priority">Important</option>
                  <option value="Urgent Priority">Urgent</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Executive Summary (Cards & SMS Preview) *
            </label>
            <textarea
              onChange={handleChange}
              name="executiveSummary"
              value={announcementData.executiveSummary}
              rows={3}
              placeholder="Brief 1-2 sentence overview visible on resident dashboard and push alerts..."
              className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition resize-none"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Full Article Body (HTML / Markdown Supported) *
            </label>
            <textarea
              rows={6}
              onChange={handleChange}
              name="fullArticle"
              value={announcementData.fullArticle}
              placeholder="<p>Detailed municipal resolution text, background rationale, designated schedules, and resident guidelines...</p>"
              className="w-full px-4 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition resize-none text-slate-600"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Cover Banner Image
            </label>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <label className="w-full sm:w-64 h-36 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl bg-slate-50/50 hover:bg-blue-50/30 flex flex-col items-center justify-center cursor-pointer transition relative overflow-hidden group">
                {announcementData.bannerImagePreview ? (
                  <img
                    src={announcementData.bannerImagePreview}
                    alt="Cover Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition mb-2 shadow-sm">
                      <Camera size={22} />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      Click to upload image
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5">
                      SVG, PNG, JPG or GIF
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleBannerChange}
                />
              </label>

              <div className="text-xs text-slate-500 space-y-1">
                <p className="font-semibold text-slate-700">
                  Recommended Image Guidelines:
                </p>
                <p>• Minimum width: 1200px (16:9 aspect ratio recommended).</p>
                <p>• Maximum file size: 5MB.</p>
                {announcementData.bannerImageFile && (
                  <button className="text-red-600 hover:underline mt-2 block font-medium">
                    Remove uploaded image
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AnnouncementForm;
