import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, Share2, PhoneCall } from "lucide-react";
import { useAnnouncement } from "../../../../hooks/useAnnouncement.hook";
import type { AnnouncementResponseApi } from "../../../../types/announcement.type";
import RescueDispatchHotline from "../rescueDispatchHotline.tsx/RescueDispatchHotline";

const ReadMore = () => {
  const { id } = useParams();
  const { getAnnouncement } = useAnnouncement();
  const [announcementData, setAnnouncementData] =
    useState<AnnouncementResponseApi | null>(null);
  const [relatedBullietinsDatan, setRelatedBullietinsData] = useState<
    AnnouncementResponseApi[]
  >([]);
  const [isHotlineOpen, setIsHotlineOpen] = useState(false);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const response = await getAnnouncement();

        if (Array.isArray(response)) {
          const found = response.find((item: any) => item.id === id);
          setAnnouncementData(found || null);
        } else if (response) {
          setAnnouncementData(response);
        } else {
          setAnnouncementData(response);
        }
      } catch (error) {
        console.error("Error fetching announcement details:", error);
      }
    };
    if (id) {
      fetchAnnouncementData();
    }
  }, [id, announcementData]);

  useEffect(() => {
    const fetchRelatedBullitinsData = async () => {
      try {
        const response = await getAnnouncement();
        setRelatedBullietinsData(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchRelatedBullitinsData();
  }, []);
  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-slate-900 transition">
              Home
            </Link>
            <span>/</span>
            <Link
              to="/announcements"
              className="hover:text-slate-900 transition"
            >
              Announcements
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">
              {announcementData?.category}
            </span>
          </div>

          <Link
            to="/community-announcement"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition font-semibold"
          >
            <ArrowLeft size={14} />
            <span>Back to List</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span className="text-blue-600 font-semibold">
                {announcementData?.category}
              </span>
              <span>•</span>
              <span>
                {announcementData?.created_at
                  ? new Date(announcementData.created_at).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )
                  : "Loading..."}
              </span>
              <span>•</span>
              <span>
                {announcementData?.created_at
                  ? new Date(announcementData.created_at).toLocaleTimeString(
                      "en-US",
                      {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      },
                    )
                  : "N/A"}
              </span>
              <span className="ml-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200/60 font-semibold text-[11px]">
                {announcementData?.advisory_priority}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight capitalize">
              {announcementData?.announcement_title}
            </h1>

            <div className="flex items-center justify-between pt-2 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm border border-blue-500/20 shrink-0">
                  {announcementData?.user?.full_legal_name
                    ? announcementData.user.full_legal_name
                        .trim()
                        .charAt(0)
                        .toUpperCase()
                    : "A"}
                </div>

                <div className="overflow-hidden">
                  <h4 className="text-xs font-bold text-slate-900 truncate capitalize">
                    {announcementData?.user?.full_legal_name ||
                      "Anonymous Author"}
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate capitalize mt-0.5">
                    {announcementData?.user?.role || "Barangay Official"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl transition cursor-pointer"
              >
                <Share2 size={14} className="text-slate-500" />
                <span>Share</span>
              </button>
            </div>

            <div className="w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/60 max-h-105">
              <img
                src={
                  announcementData?.cover_banner_url &&
                  announcementData.cover_banner_url.trim() !== ""
                    ? announcementData.cover_banner_url
                    : "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&fit=crop"
                }
                alt={
                  announcementData?.announcement_title || "Announcement Banner"
                }
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-sm text-slate-700 leading-relaxed space-y-4 pt-2">
              {announcementData?.full_article}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase pb-3 border-b border-slate-100">
                RELATED BULLETINS
              </h3>

              <div className="space-y-4">
                {relatedBullietinsDatan.map((list, key) => (
                  <div key={key}>
                    <div className="space-y-1">
                      <span className="text-xs text-blue-600 font-semibold">
                        {list.category}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 capitalize hover:text-blue-600 transition cursor-pointer line-clamp-2">
                        {list.announcement_title}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {new Date(list.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 p-6 shadow-lg border border-slate-800 text-white space-y-4">
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                EMERGENCY ASSISTANCE?
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                If this matter requires immediate municipal dispatch or medical
                rescue, connect to 911 immediately.
              </p>

              <button
                type="button"
                onClick={() => setIsHotlineOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition shadow-md shadow-rose-600/20 cursor-pointer uppercase tracking-wide"
              >
                <PhoneCall size={14} />
                <span>CONTACT EMERGENCY DESK</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      {isHotlineOpen && (
        <RescueDispatchHotline onClose={() => setIsHotlineOpen(false)} />
      )}
    </div>
  );
};

export default ReadMore;
