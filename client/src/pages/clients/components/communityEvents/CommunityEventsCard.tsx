import { Link } from "react-router-dom";
import { useCommunityEvents } from "../../../../hooks/useCommunityEvents.hook";
import type { CommunityEventApiResponse } from "../../../../types/communityEvents.types";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const CommunityEventsCard = () => {
  const { getCommunityEvents } = useCommunityEvents();
  const [communityEventsData, setCommunityEventsData] = useState<
    CommunityEventApiResponse[]
  >([]);

  useEffect(() => {
    const fetchCommunityEventsData = async () => {
      try {
        const response = await getCommunityEvents();
        setCommunityEventsData(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCommunityEventsData();
  }, []);
  return (
    <section className="w-full bg-slate-50/50 py-12 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-slate-200/60 pb-4 mb-8">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-emerald-600 uppercase">
              CALENDAR & PARTICIPATION
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Upcoming Community Events
            </h2>
          </div>
          <Link
            to="/community-events"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
          >
            <span>View Full Calendar</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {communityEventsData && communityEventsData.length > 0 ? (
            communityEventsData.map((list, index) => (
              <div
                key={list.id || index}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="text-emerald-600 font-semibold uppercase">
                      {list.category}
                    </span>
                    <span className="text-slate-400 font-medium"></span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-3 line-clamp-1 capitalize">
                    {list.eventtitle}
                  </h3>

                  <div className="space-y-1.5 text-xs text-slate-500 font-medium mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400 shrink-0" />
                      <span>
                        {list?.community_event_date
                          ? new Date(
                              list.community_event_date,
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "Loading..."}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-slate-400 shrink-0" />
                      <span>
                        {list?.community_event_time
                          ? new Date(
                              list.community_event_time,
                            ).toLocaleTimeString("en-US", {
                              hour: "numeric",
                              minute: "2-digit",
                              hour12: true,
                            })
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-slate-400 shrink-0" />
                      <span className="line-clamp-1 capitalize">
                        {list.location_or_venue}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2">
                    {list.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium line-clamp-1 capitalize max-w-35">
                    {list.organizer}
                  </span>
                  <Link
                    to={`/community-events/${list.id || ""}`}
                    className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:text-emerald-700 shrink-0"
                  >
                    <span>Event Details</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-10 text-center bg-white rounded-2xl border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">
                No community events available.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CommunityEventsCard;
