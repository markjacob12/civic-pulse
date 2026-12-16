import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CommunityEventApiResponse } from "../../../types/communityEvents.types";
import { useCommunityEvents } from "../../../hooks/useCommunityEvents.hook";
import DeleteCommunityEventsWarning from "./DeleteCommunityEventsWarning";

const CommunityEvents = () => {
  const { getCommunityEvents, deleteCommunityEvents } = useCommunityEvents();
  const [communityEventsData, setCommunityEventsData] = useState<
    CommunityEventApiResponse[]
  >([]);
  const [selectedId, setSelectedId] = useState<string | null | undefined>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [popUpDeleteWarning, setPopUpDeleteWarning] = useState(false);

  const formatEventTime = (timeString?: string): string => {
    if (!timeString) return "";

    const [hours, minutes] = timeString.split(":");
    if (!hours || !minutes) return timeString;

    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    const formattedHour = h % 12 || 12;

    return `${formattedHour}:${minutes} ${ampm}`;
  };

  useEffect(() => {
    const fetchCommunityEventsData = async () => {
      try {
        const response = await getCommunityEvents();

        setCommunityEventsData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCommunityEventsData();
  }, []);

  const handleDeleteCommunityEvents = async (id: string | null | undefined) => {
    if (!id) return;
    setIsLoading(true);
    try {
      await deleteCommunityEvents(id);
      setCommunityEventsData((prev) => prev.filter((item) => item.id !== id));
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Community Events & Assemblies Management
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Schedule town halls, environmental cleanup programs, and civic
              training events.
            </p>
          </div>

          <Link
            to="/communityEvents-form"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition self-start md:self-auto"
          >
            <Plus size={16} />
            <span>Schedule New Event</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 text-xs font-semibold uppercase tracking-wider bg-slate-50/30">
                  <th className="py-3.5 px-6">Event Name & Category</th>
                  <th className="py-3.5 px-6">Date & Time</th>
                  <th className="py-3.5 px-6">Location</th>
                  <th className="py-3.5 px-6">Organizer</th>

                  <th className="py-3.5 px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {communityEventsData && communityEventsData.length > 0 ? (
                  communityEventsData.map(
                    (list: CommunityEventApiResponse, index: number) => (
                      <tr
                        key={list.id || index}
                        className="hover:bg-slate-50/60 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-900 capitalize">
                            {list.eventtitle}
                          </div>
                          <div className="text-xs text-teal-600 font-medium mt-0.5 capitalize">
                            {list.category}
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium whitespace-nowrap">
                          <div className="text-xs text-slate-900 font-semibold">
                            <p className="text-xs text-slate-900 font-semibold">
                              {new Date(
                                list.community_event_date,
                              ).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {formatEventTime(list.community_event_time)}
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 text-xs font-medium capitalize">
                          {list.location_or_venue}
                        </td>

                        <td className="py-4 px-6 text-slate-600 text-xs font-medium whitespace-nowrap capitalize">
                          {list.organizer}
                        </td>

                        <td className="py-4 px-6 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedId(list.id);
                              setPopUpDeleteWarning(true);
                            }}
                            className="text-slate-400 hover:text-rose-600 transition p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                            title="Delete Event"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ),
                  )
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 border border-slate-200/60 shadow-sm">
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
                            No community events scheduled yet
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Get started by scheduling a new town hall, assembly,
                            or civic program.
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
        <DeleteCommunityEventsWarning
          onClose={() => setPopUpDeleteWarning(false)}
          submitDelete={() => handleDeleteCommunityEvents(selectedId)}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

export default CommunityEvents;
