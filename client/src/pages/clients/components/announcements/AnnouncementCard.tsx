import { Link } from "react-router-dom";
import { useAnnouncement } from "../../../../hooks/useAnnouncement.hook";
import type { AnnouncementResponseApi } from "../../../../types/announcement.type";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const AnnouncementCard = () => {
  const { getAnnouncement } = useAnnouncement();
  const [announcementData, setAnnouncementData] = useState<
    AnnouncementResponseApi[]
  >([]);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const response = await getAnnouncement();
        setAnnouncementData(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAnnouncementData();
  }, []);
  return (
    <section className="w-full bg-slate-50/50 py-12 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-slate-200/60 pb-4 mb-8">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
              PUBLIC BULLETINS
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Latest Community Announcements
            </h2>
          </div>
          <Link
            to="/community-announcement"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
          >
            <span>Browse All ({announcementData.length})</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcementData && announcementData.length > 0 ? (
            announcementData.slice(0, 3).map((item: any, index: number) => (
              <div
                key={item.id || index}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={
                        item.cover_banner_url ||
                        item.image ||
                        "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&fit=crop"
                      }
                      alt={item.announcement_title || "Announcement Banner"}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                      <span className="text-blue-600 font-semibold">
                        {item.category || "Community"}
                      </span>
                      <span>•</span>
                      <span>
                        {item.created_at
                          ? new Date(item.created_at).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )
                          : "Loading"}
                      </span>
                      <span>•</span>
                      <span>
                        {" "}
                        {item?.created_at
                          ? new Date(item.created_at).toLocaleTimeString(
                              "en-US",
                              {
                                hour: "numeric",
                                minute: "2-digit",
                                hour12: true,
                              },
                            )
                          : "N/A"}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mt-2 line-clamp-1 capitalize">
                      {item.announcement_title ||
                        item.title ||
                        "Untitled Announcement"}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {item.executive_summary ||
                        item.content ||
                        "No description provided."}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium truncate max-w-37.5"></span>
                  <Link
                    to={`/read-more/${item.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 shrink-0"
                  >
                    <span>Read More</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-600">
                No announcements available at the moment.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AnnouncementCard;
