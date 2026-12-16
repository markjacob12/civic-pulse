import { useState } from "react";
import { Link } from "react-router-dom";
import type { CommunityEventTypes } from "../../../types/communityEvents.types";
import { useCommunityEvents } from "../../../hooks/useCommunityEvents.hook";
import {
  ArrowLeft,
  Upload,
  X,
  MapPin,
  CalendarDays,
  CaseUpper,
  Send,
  Check,
  Users,
} from "lucide-react";

const CommunityEventsForm = () => {
  const { createCommunityEvents } = useCommunityEvents();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setSuccessMessage] = useState(false);
  const [isError, setError] = useState(false);

  const [communityEventsData, setCommunityEventsData] =
    useState<CommunityEventTypes>({
      eventTitle: "",
      eventDate: "",
      eventTime: "",
      locationOrVenue: "",
      category: "",
      organizer: "",
      description: "",
      bannerImagePreview: "",
      bannerImageFile: null,
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setCommunityEventsData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageDesignPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      setCommunityEventsData((prev) => ({
        ...prev,
        bannerImageFile: null,
        bannerImagePreview: "",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setCommunityEventsData((prev) => ({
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
      !communityEventsData.eventTitle &&
      !communityEventsData.eventDate &&
      !communityEventsData.eventTime
    ) {
      setError(true);
      setTimeout(() => {
        setError(false);
      }, 4000);
      return;
    }

    setIsLoading(true);
    try {
      await createCommunityEvents(communityEventsData);
      setSuccessMessage(true);
      setCommunityEventsData({
        eventTitle: "",
        eventDate: "",
        eventTime: "",
        locationOrVenue: "",
        category: "",
        organizer: "",
        description: "",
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
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-5 bg-slate-50/50 min-h-screen font-sans">
      <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <Link
          to="/communityEvents"
          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition duration-200 border border-slate-100"
          title="Back to Events List"
        >
          <ArrowLeft size={18} strokeWidth={2.5} />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Add New Community Event
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Fill in the details below to publish a new event or gathering.
          </p>
        </div>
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
              Your advisory has been successfully broadcasted to the community
              network.
            </p>
          </div>
        </div>
      )}

      {isError && (
        <div className="flex items-center space-x-3 rounded-xl border border-rose-200 bg-rose-50/80 p-4 text-rose-800 shadow-sm transition-all animate-in fade-in duration-200">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white shrink-0 shadow-sm shadow-rose-500/20">
            <X size={18} strokeWidth={2.5} />
          </span>
          <div>
            <h3 className="text-xs font-bold text-rose-900">
              Publication Failed!
            </h3>
            <p className="mt-0.5 text-[11px] text-rose-700 leading-relaxed">
              Please complete all required fields before broadcasting your
              community event.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CaseUpper size={18} className="text-blue-500" />
              Core Event Information
            </h2>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Event Title
            </label>
            <input
              type="text"
              name="eventTitle"
              onChange={handleChange}
              value={communityEventsData.eventTitle}
              placeholder="e.g. Annual Barangay Health Fair"
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition placeholder:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                name="category"
                onChange={handleChange}
                value={communityEventsData.category}
                className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition cursor-pointer text-slate-700"
              >
                <option value="" disabled>
                  Select Category
                </option>

                <option value="Health">Health</option>
                <option value="Community">Community</option>
                <option value="Sports">Sports</option>
                <option value="Government">Government</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <CalendarDays size={14} className="text-slate-400" />
                Date
              </label>
              <input
                type="date"
                onChange={handleChange}
                value={communityEventsData.eventDate}
                name="eventDate"
                className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-700"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <CalendarDays size={14} className="text-slate-400" />
                Time
              </label>
              <input
                type="time"
                onChange={handleChange}
                value={communityEventsData.eventTime}
                name="eventTime"
                className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-700"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Users size={14} className="text-slate-400" />
                Oragnzer
              </label>
              <input
                type="text"
                onChange={handleChange}
                value={communityEventsData.organizer}
                name="organizer"
                placeholder="e.g. Barangay Council"
                className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-700"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <MapPin size={14} className="text-slate-400" />
              Location / Venue
            </label>
            <input
              type="text"
              name="locationOrVenue"
              onChange={handleChange}
              value={communityEventsData.locationOrVenue}
              placeholder="e.g. Barangay Hall Multi-Purpose Center"
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Event Description
            </label>
            <textarea
              name="description"
              onChange={handleChange}
              value={communityEventsData.description}
              rows={4}
              placeholder="Describe the event details..."
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition placeholder:text-slate-400 resize-none"
            />
          </div>
        </div>

        <div className="lg:col-span-1 space-y-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Event Banner / Image
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Upload a clean banner image.
              </p>
            </div>

            {!communityEventsData.bannerImagePreview ? (
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl cursor-pointer bg-slate-50 hover:bg-blue-50/50 transition">
                <div className="flex flex-col items-center justify-center p-4 text-center">
                  <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm mb-2 text-blue-500">
                    <Upload className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <p className="text-xs text-slate-700 font-semibold">
                    Click to upload image
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    PNG, JPG or GIF
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageDesignPreview}
                />
              </label>
            ) : (
              <div className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
                <img
                  src={communityEventsData.bannerImagePreview}
                  alt="Event Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  className="absolute top-2.5 right-2.5 p-1.5 bg-rose-600/90 text-white rounded-full shadow hover:bg-rose-700 transition"
                >
                  <X size={14} strokeWidth={2.5} />
                </button>
              </div>
            )}
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col gap-2.5">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition duration-200 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer"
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
                  <span>Publishing Event...</span>
                </>
              ) : (
                <>
                  <span>Publish Community Event</span>
                  <Send size={15} />
                </>
              )}
            </button>

            <Link
              to="/communityEvents"
              className={`w-full text-center px-4 py-2.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition border border-slate-200/50 ${
                isLoading ? "pointer-events-none opacity-50" : ""
              }`}
            >
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CommunityEventsForm;
