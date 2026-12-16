import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useCommunityEvents } from "../../../../hooks/useCommunityEvents.hook";
import type { CommunityEventApiResponse } from "../../../../types/communityEvents.types";
import { CalendarDays } from "lucide-react";

const UpComingEventsOverview = () => {
  const { getCommunityEvents } = useCommunityEvents();
  const [communityEventsData, setCommunityEventsData] = useState<
    CommunityEventApiResponse[]
  >([]);

  useEffect(() => {
    const fetchCommunityEvents = async () => {
      try {
        const respond = await getCommunityEvents();
        setCommunityEventsData(respond);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCommunityEvents();
  }, []);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
          UPCOMING EVENTS
        </h3>
        <Link
          to="/community-events"
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
        >
          Calendar
        </Link>
      </div>

      {communityEventsData && communityEventsData.length > 0 ? (
        communityEventsData.map((list, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-start gap-3.5 pb-3.5 border-b border-slate-100 last:border-b-0 last:pb-0">
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/80 flex flex-col items-center justify-center shrink-0 text-slate-800">
                <span className="text-[10px] font-bold uppercase tracking-wide text-blue-600">
                  {list?.community_event_date
                    ? new Date(list.community_event_date).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                        },
                      )
                    : "N/A"}
                </span>
                <span className="text-sm font-extrabold leading-tight">
                  {list?.community_event_date
                    ? new Date(list.community_event_date).toLocaleDateString(
                        "en-US",
                        {
                          day: "2-digit",
                        },
                      )
                    : "N/A"}
                </span>
              </div>
              <div className="space-y-0.5 w-full">
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1 capitalize">
                  {list.eventtitle}
                </h4>
                <p className="text-[11px] text-slate-500 line-clamp-1 capitalize">
                  {list.location_or_venue}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  {list?.community_event_time
                    ? new Date(list.community_event_time).toLocaleTimeString(
                        "en-US",
                        {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        },
                      )
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full py-12 px-4 text-center bg-white rounded-3xl border border-slate-200/80 shadow-xs flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-400">
            <CalendarDays size={22} />
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-800">
              No Community Events Yet
            </h3>
            <p className="text-xs text-slate-400 max-w-sm">
              There are currently no scheduled public gatherings or events.
              Check back soon for updates.
            </p>
          </div>
        </div>
      )}

      <div className="pt-2">
        <Link
          to="/community-events"
          className="w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl transition shadow-sm"
        >
          <span>See All Community Gatherings</span>
        </Link>
      </div>
    </div>
  );
};

export default UpComingEventsOverview;
