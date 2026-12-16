import { Link } from "react-router-dom";
import { useAnnouncement } from "../../hooks/useAnnouncement.hook";
import type { AnnouncementResponseApi } from "../../types/announcement.type";
import { useEffect, useState } from "react";

const RecentAnnouncements = () => {
  const { getAnnouncement } = useAnnouncement();
  const [recenetAnnouncement, setRecentAnnouncement] = useState<
    AnnouncementResponseApi[]
  >([]);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const response = await getAnnouncement();
        setRecentAnnouncement(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchAnnouncementData();
  }, []);
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const fullLegalName = user?.full_legal_name;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight">
            Recent Announcements
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Published bulletins and drafted notices
          </p>
        </div>
        <Link
          to="/announcements"
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition flex items-center gap-1"
        >
          Manage All &rarr;
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              <th className="pb-3 px-4">Title & Category</th>
              <th className="pb-3 px-4">Author</th>
              <th className="pb-3 px-4">Date</th>
              <th className="pb-3 px-4">Priority</th>
              <th className="pb-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {recenetAnnouncement && recenetAnnouncement.length > 0 ? (
              recenetAnnouncement.map((list, index) => {
                const priorityLower = (
                  list.advisory_priority || ""
                ).toLowerCase();
                const priorityStyle =
                  priorityLower.includes("rgent") ||
                  priorityLower.includes("high") ||
                  priorityLower.includes("critical")
                    ? "bg-rose-50/80 text-rose-700 border-rose-200/70"
                    : priorityLower.includes("medium") ||
                        priorityLower.includes("moderate")
                      ? "bg-amber-50/80 text-amber-700 border-amber-200/70"
                      : "bg-blue-50/80 text-blue-700 border-blue-200/70";

                const statusLower = (list.status || "").toLowerCase();
                const statusStyle =
                  statusLower.includes("published") ||
                  statusLower.includes("active")
                    ? "bg-emerald-50/80 text-emerald-700 border-emerald-200/70"
                    : statusLower.includes("draft") ||
                        statusLower.includes("pending")
                      ? "bg-amber-50/80 text-amber-700 border-amber-200/70"
                      : "bg-slate-100 text-slate-600 border-slate-200/80";

                const authorName = fullLegalName
                  ? fullLegalName.trim()
                  : "Admin";

                return (
                  <tr
                    key={list.id || index}
                    className="hover:bg-slate-50/80 transition-colors duration-150 group"
                  >
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors capitalize truncate">
                        {list.announcement_title}
                      </p>
                      <span className="inline-flex items-center text-[11px] text-blue-600 font-medium mt-1 bg-blue-50/80 px-2 py-0.5 rounded-md capitalize">
                        {list.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 font-normal whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-[11px] font-semibold border border-slate-200 shrink-0">
                          {authorName.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs font-medium text-slate-600 capitalize">
                          {authorName.toLowerCase()}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 text-xs whitespace-nowrap font-normal">
                      {list.created_at
                        ? new Date(list.created_at).toLocaleDateString(
                            "en-US",
                            {
                              dateStyle: "medium",
                            },
                          )
                        : "—"}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 text-[11px] font-medium rounded-lg border capitalize ${priorityStyle}`}
                      >
                        {list.advisory_priority || "Normal"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 text-[11px] font-medium rounded-lg border capitalize ${statusStyle}`}
                      >
                        {list.status || "Published"}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="py-12 text-center">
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
                        Get started by broadcasting a new community advisory or
                        update.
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
  );
};

export default RecentAnnouncements;
