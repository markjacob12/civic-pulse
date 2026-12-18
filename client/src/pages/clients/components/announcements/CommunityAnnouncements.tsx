import { Link } from "react-router-dom";
import { useAnnouncement } from "../../../../hooks/useAnnouncement.hook";
import type { AnnouncementResponseApi } from "../../../../types/announcement.type";
import { Search, BookOpen, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const CommunityAnnouncements = () => {
  const { getAnnouncement } = useAnnouncement();
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [currentTab, setCurrentTab] = useState("All");
  const [announcementsAllData, setAnnouncementsAllData] = useState<
    AnnouncementResponseApi[]
  >([]);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const response = await getAnnouncement();
        setAnnouncementsAllData(response || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAnnouncementData();
  }, [getAnnouncement]);

  const filteredAnnouncements = useMemo(() => {
    let result = announcementsAllData;

    if (search.trim() !== "") {
      result = result.filter((item) =>
        item.announcement_title
          .toLocaleLowerCase()
          .includes(search.toLocaleLowerCase()),
      );
    }

    if (priorityFilter !== "" && priorityFilter !== "all") {
      result = result.filter(
        (item) =>
          item.advisory_priority.toLocaleLowerCase() ===
          priorityFilter.toLocaleLowerCase(),
      );
    }

    if (currentTab.toLowerCase() !== "all") {
      result = result.filter((item) => {
        const categoryOfAnnouncement = (
          item.category || ""
        ).toLocaleLowerCase();
        return categoryOfAnnouncement === currentTab.toLocaleLowerCase();
      });
    }

    return result;
  }, [announcementsAllData, search, priorityFilter, currentTab]);
  return (
    <div className="min-h-screen bg-slate-50/50 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0b1329] p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-800 text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-medium text-slate-300 shadow-sm mb-3 sm:mb-4">
            <BookOpen size={13} className="text-blue-400 shrink-0" />
            <span>Municipal Information Bureau</span>
          </div>

          <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white max-w-2xl leading-tight">
            Community Announcements & Public Bulletins
          </h1>
          <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Verified official advisories, project consultations, community
            health programs, and administrative resolutions.
          </p>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative w-full lg:flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search announcements by title, keyword, or author..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 bg-slate-50/50"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex items-center gap-2.5 sm:gap-3 w-full lg:w-auto text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2 w-full lg:w-auto">
                <span className="shrink-0">Sort:</span>
                <select className="flex-1 lg:flex-none px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none font-semibold text-slate-800 cursor-pointer">
                  <option value="recent">Most Recent</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>

              <div className="flex items-center gap-2 w-full lg:w-auto">
                <span className="shrink-0">Priority:</span>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="flex-1 lg:flex-none px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none font-semibold text-slate-800 cursor-pointer"
                >
                  <option value="all">All Priorities</option>
                  <option value="Normal Priority">Normal Priority</option>
                  <option value="Important Priority">Important Priority</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 -mx-1 px-1 scrollbar-none">
            {[
              "All",
              "General",
              "Community",
              "Health",
              "Public Safety",
              "Events",
              "Maintenance",
              "Government",
              "Education",
            ].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setCurrentTab(category)}
                className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold rounded-xl transition cursor-pointer shrink-0 ${
                  currentTab.toLowerCase() === category.toLowerCase()
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredAnnouncements && filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((list, index) => (
              <div
                key={list.id || index}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="relative aspect-16/10 sm:h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={
                        list.cover_banner_url ??
                        "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&fit=crop"
                      }
                      alt={list.announcement_title || "Announcement banner"}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold rounded-lg bg-white/95 text-rose-600 shadow-sm border border-rose-100 uppercase">
                      {list.advisory_priority}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-slate-400">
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
                      <span>•</span>
                      <span>
                        {list?.created_at
                          ? new Date(list.created_at).toLocaleTimeString(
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

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-2 line-clamp-2 sm:line-clamp-1 capitalize">
                      {list.announcement_title}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {list.executive_summary}
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="text-slate-700 font-bold truncate capitalize">
                      {list.user?.full_legal_name || "Barangay Official"}
                    </p>
                  </div>

                  <Link
                    to={`/read-more/${list.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 shrink-0 whitespace-nowrap"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">
                No announcements found.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityAnnouncements;
