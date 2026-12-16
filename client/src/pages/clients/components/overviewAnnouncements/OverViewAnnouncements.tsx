import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAnnouncement } from "../../../../hooks/useAnnouncement.hook";
import type { AnnouncementResponseApi } from "../../../../types/announcement.type";

const OverViewAnnouncements = () => {
  const { getAnnouncement } = useAnnouncement();
  const [announcementsData, setAnnouncementsData] = useState<
    AnnouncementResponseApi[]
  >([]);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const respond = await getAnnouncement();
        setAnnouncementsData(respond);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAnnouncementData();
  }, []);
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
            Community Announcements
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Official notices published by municipal authorities
          </p>
        </div>
        <Link
          to="/community-announcement"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
        >
          <span>Browse All</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      {announcementsData && announcementsData.length > 0 ? (
        announcementsData.map((list, index) => (
          <div key={index} className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between hover:shadow-md transition duration-200">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full">
                {/* Thumbnail Image */}
                <div className="h-28 w-full sm:w-40 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={
                      list.cover_banner_url ??
                      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&fit=crop"
                    }
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Details Content */}
                <div className="space-y-1.5 w-full">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-400">
                    <span className="text-blue-600 font-semibold">
                      {list.category}
                    </span>
                    <span>•</span>
                    <span>
                      {list.created_at
                        ? new Date(list.created_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )
                        : "Loading"}
                    </span>
                    <span className="ml-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200/60 font-semibold text-[10px]">
                      {list.advisory_priority}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1 capitalize">
                    {list.announcement_title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2">
                    {list.full_article}
                  </p>

                  <p className="text-[11px] text-slate-400 pt-1">
                    By{" "}
                    <span className="font-medium text-slate-600 capitalize">
                      {list.user?.full_legal_name}
                    </span>
                  </p>
                </div>
              </div>

              <div className="shrink-0 self-end sm:self-center">
                <Link
                  to={`/read-more/${list.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
                >
                  <span>Read Bulletin</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-6 text-xs text-slate-400">
          No announcements available.
        </div>
      )}
    </div>
  );
};

export default OverViewAnnouncements;
