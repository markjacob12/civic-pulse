import { Link } from "react-router-dom";
import { Plus, Search, ChevronDown, Trash2 } from "lucide-react";
import { useAnnouncement } from "../../../hooks/useAnnouncement.hook";
import { useEffect, useState } from "react";
import type { AnnouncementResponseApi } from "../../../types/announcement.type";
import DeleteAnnouncementWaring from "./DeleteAnnouncementWaring";

const Announcements = () => {
  const { getAnnouncement, deleteAnnouncement } = useAnnouncement();
  const [search, setSearch] = useState("");
  const [categoryFillter, setCategoryFillter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [popUpDeleteWarning, setPopUpDeleteWarning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [announcementData, setAnnouncementData] = useState<
    AnnouncementResponseApi[]
  >([]);
  const [allAnnouncements, setAllAnnouncements] = useState<
    AnnouncementResponseApi[]
  >([]);

  // ─────────────────────────────────────────
  //      FETCH ANNOUNCEMENT DATA
  // ─────────────────────────────────────────

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const response = await getAnnouncement();
        setAnnouncementData(response);
        setAllAnnouncements(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAnnouncementData();
  }, []);

  // ─────────────────────────────────────────
  // ─────────────────────────────────────────
  //     GET USER'S FULL LEGAL NAME
  // ─────────────────────────────────────────
  // ─────────────────────────────────────────
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const fullLegalName = user?.full_legal_name;

  // ─────────────────────────────────────────
  //    SEARCH AND FILTER ANNOUNCEMENTS
  // ─────────────────────────────────────────

  useEffect(() => {
    let result = allAnnouncements;

    if (search.trim() !== "") {
      result = result.filter((item) =>
        item.announcement_title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (categoryFillter !== "") {
      result = result.filter(
        (item) => item.category.toLowerCase() === categoryFillter.toLowerCase(),
      );
    }

    if (priorityFilter !== "") {
      result = result.filter(
        (item) =>
          item.advisory_priority.toLowerCase() === priorityFilter.toLowerCase(),
      );
    }
    setAnnouncementData(result);
  }, [search, categoryFillter, priorityFilter, allAnnouncements]);

  // ─────────────────────────────────────────
  //          DELETE ANNOUNCEMENT
  // ─────────────────────────────────────────

  const handleDeleteAnnouncements = async (id: string | null) => {
    if (!id) return;
    setIsLoading(true);
    try {
      await deleteAnnouncement(id);
      setAllAnnouncements((prev) => prev.filter((iteam) => iteam.id !== id));
      setPopUpDeleteWarning(false);
      setSelectedId(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="p-8 space-y-6 bg-slate-50/50 min-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl ">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Announcements & Bulletins Management
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Author, schedule, edit, and archive official public notices and
              resolutions.
            </p>
          </div>

          <Link
            to="/announcements-form"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition self-start md:self-auto"
          >
            <Plus size={16} />
            <span>Create Announcement</span>
          </Link>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Title..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-40">
              <select
                className="w-full px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition appearance-none cursor-pointer pr-10"
                value={categoryFillter}
                onChange={(e) => setCategoryFillter(e.target.value)}
              >
                <option value="" disabled>
                  All Categories
                </option>
                <option value="Health">Health</option>
                <option value="Community">Community</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Government">Government</option>
                <option value="Education">Education</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                <ChevronDown size={15} />
              </div>
            </div>

            <div className="relative w-full md:w-40">
              <select
                onChange={(e) => setPriorityFilter(e.target.value)}
                value={priorityFilter}
                className="w-full px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition appearance-none cursor-pointer pr-10"
              >
                <option value="" disabled>
                  Priority
                </option>
                <option value="Normal Priority">Normal Priority</option>
                <option value="Important Priority">Important Priority</option>
                <option value="Urgent Priority">Urgent Priority</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                <ChevronDown size={15} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-[11px] font-semibold uppercase tracking-wider bg-slate-50/60">
                  <th className="py-4 px-6">Title & Category</th>
                  <th className="py-4 px-6">Author</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6">Priority</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {announcementData && announcementData.length > 0 ? (
                  announcementData.map((list, index) => {
                    const priorityLower = (
                      list.advisory_priority || ""
                    ).toLowerCase();
                    const priorityStyle =
                      priorityLower.includes("urgent") ||
                      priorityLower.includes("high") ||
                      priorityLower.includes("critical")
                        ? "bg-rose-50 text-rose-700 border-rose-200/70"
                        : priorityLower.includes("medium") ||
                            priorityLower.includes("moderate")
                          ? "bg-amber-50 text-amber-700 border-amber-200/70"
                          : "bg-blue-50 text-blue-700 border-blue-200/70";

                    const statusLower = (list.status || "").toLowerCase();
                    const statusStyle =
                      statusLower.includes("published") ||
                      statusLower.includes("active")
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                        : statusLower.includes("draft") ||
                            statusLower.includes("pending")
                          ? "bg-amber-50 text-amber-700 border-amber-200/70"
                          : "bg-slate-100 text-slate-600 border-slate-200/80";

                    const authorName = fullLegalName
                      ? fullLegalName.trim()
                      : "Admin";

                    return (
                      <tr
                        key={list.id || index}
                        className="hover:bg-slate-50/70 transition-colors group"
                      >
                        <td className="py-4 px-6 max-w-xs">
                          <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors capitalize truncate">
                            {list.announcement_title}
                          </p>
                          <p className="text-[11px] text-blue-600 font-medium mt-0.5 capitalize">
                            {list.category}
                          </p>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-normal whitespace-nowrap capitalize">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-[11px] font-semibold border border-slate-200/80 shrink-0">
                              {authorName.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-xs font-medium text-slate-700">
                              {authorName.toLowerCase()}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-500 text-xs font-normal whitespace-nowrap">
                          {list.created_at
                            ? new Date(list.created_at).toLocaleDateString(
                                "en-US",
                                {
                                  dateStyle: "medium",
                                },
                              )
                            : "—"}
                        </td>

                        <td className="py-4 px-6 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border capitalize ${priorityStyle}`}
                          >
                            {list.advisory_priority || "Normal"}
                          </span>
                        </td>

                        <td className="py-4 px-6 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border capitalize ${statusStyle}`}
                          >
                            {list.status || "Published"}
                          </span>
                        </td>

                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedId(list.id);
                              setPopUpDeleteWarning(true);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition-all duration-200 active:scale-95 shadow-2xs cursor-pointer"
                          >
                            <Trash2 size={13} />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-14 text-center">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 border border-slate-200/60 shadow-2xs">
                          <svg
                            className="h-6 w-6"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z"
                            />
                          </svg>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-slate-700">
                            No announcements published yet
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Get started by broadcasting a new community advisory
                            or update.
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {popUpDeleteWarning && (
        <DeleteAnnouncementWaring
          onClose={() => setPopUpDeleteWarning(false)}
          onSubmitDelete={() => handleDeleteAnnouncements(selectedId)}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

export default Announcements;
