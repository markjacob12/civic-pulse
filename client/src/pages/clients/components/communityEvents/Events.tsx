import { useEffect, useState } from "react";
import { useCommunityEvents } from "../../../../hooks/useCommunityEvents.hook";
import type { CommunityEventApiResponse } from "../../../../types/communityEvents.types";
import {
  CalendarDays,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const Events = () => {
  const { getCommunityEvents, registerEvent } = useCommunityEvents();
  const [activeFilter, setActiveFilter] = useState("all");
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("civic_my_registered_events");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [communityEventsData, setCommunityEventsData] = useState<
    CommunityEventApiResponse[]
  >([]);

  const getCurrentUserId = (): string | null => {
    try {
      const userStorage = localStorage.getItem("user");
      if (userStorage) {
        const parsedUser = JSON.parse(userStorage);
        const id = parsedUser?.id || parsedUser?._id;
        return id ? String(id) : null;
      }
    } catch (e) {
      console.error("Error parsing user from localStorage:", e);
    }
    return null;
  };

  const fetchCommunityEvents = async () => {
    try {
      const response = await getCommunityEvents();
      const eventsList: CommunityEventApiResponse[] = response || [];
      setCommunityEventsData(eventsList);

      const currentUserId = getCurrentUserId();

      if (currentUserId && eventsList.length > 0) {
        const dbRegisteredIds = eventsList
          .filter((event: any) => {
            if (!event.attendees || !Array.isArray(event.attendees))
              return false;

            return event.attendees.some((att: any) => {
              const attId =
                typeof att === "object" ? att?.userId || att?.id : att;
              return String(attId) === String(currentUserId);
            });
          })
          .map((event: any) => String(event.id));

        setRegisteredEventIds((prev) => {
          const combined = Array.from(new Set([...prev, ...dbRegisteredIds]));
          localStorage.setItem(
            "civic_my_registered_events",
            JSON.stringify(combined),
          );
          return combined;
        });
      }
    } catch (error) {
      console.error("Error fetching community events:", error);
    }
  };

  useEffect(() => {
    fetchCommunityEvents();
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filterEvents = communityEventsData.filter((events) => {
    if (!events.community_event_date) return false;

    const eventDate = new Date(events.community_event_date);
    eventDate.setHours(0, 0, 0, 0);

    if (activeFilter === "today") {
      return eventDate.getTime() === today.getTime();
    }

    if (activeFilter === "week") {
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      return eventDate >= today && eventDate <= nextWeek;
    }

    if (activeFilter === "month") {
      return (
        eventDate.getMonth() === today.getMonth() &&
        eventDate.getFullYear() === today.getFullYear()
      );
    }
    return true;
  });

  const handleEventRegister = async (userId?: string, eventId?: string) => {
    const currentUserId = userId || getCurrentUserId();

    if (!currentUserId || !eventId) {
      alert("Kailangan mo munang mag-log in o piliin ang event.");
      return;
    }

    try {
      await registerEvent(currentUserId, eventId);

      setRegisteredEventIds((prev) => {
        const updated = Array.from(new Set([...prev, String(eventId)]));
        localStorage.setItem(
          "civic_my_registered_events",
          JSON.stringify(updated),
        );
        return updated;
      });

      alert("Matagumpay kang nakapag-register!");
      await fetchCommunityEvents();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "May naganap na error sa pag-register.";

      alert(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#0b1329] p-8 sm:p-10 shadow-xl border border-slate-800 text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-3.5 py-1 text-xs font-semibold text-emerald-400 shadow-sm mb-4">
            <CalendarDays size={13} className="text-emerald-400" />
            <span>Civic Engagement Calendar</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-2xl leading-tight">
            Community Events & Public Gatherings
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            Neighborhood assemblies, disaster preparedness workshops,
            environmental tree planting drives, and local cultural festivals.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition cursor-pointer shrink-0 ${
                activeFilter === "all"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-800"
              }`}
            >
              All Events
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("today")}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition cursor-pointer shrink-0 ${
                activeFilter === "today"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("week")}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition cursor-pointer shrink-0 ${
                activeFilter === "week"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              This Week
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("month")}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition cursor-pointer shrink-0 ${
                activeFilter === "month"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              This Month
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filterEvents && filterEvents.length > 0 ? (
            filterEvents.map((list, index) => (
              <div
                key={list.id || index}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={
                        list.community_event_banner_url ||
                        "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&fit=crop"
                      }
                      alt={list.eventtitle || "Announcement Banner"}
                      className="h-full w-full object-cover"
                    />
                    <span className="capitalize absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white/95 text-slate-800 shadow-sm">
                      {list.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-1.5 text-emerald-600">
                        <Calendar size={14} />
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
                    </div>

                    <h3 className="text-base font-bold text-slate-900 line-clamp-1 capitalize">
                      {list.eventtitle}
                    </h3>

                    <div className="space-y-1 text-xs text-slate-500 font-medium">
                      <div className="flex items-center gap-2">
                        <Clock size={13} className="text-slate-400 shrink-0" />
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
                        <MapPin size={13} className="text-slate-400 shrink-0" />
                        <span className="line-clamp-1 capitalize">
                          {list.location_or_venue}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2 pt-1">
                      {list.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium truncate max-w-35 capitalize">
                    {list.organizer}
                  </span>

                  {list.id && registeredEventIds.includes(String(list.id)) ? (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 rounded-xl border border-emerald-100 shrink-0 cursor-default"
                    >
                      <CheckCircle2 size={13} />
                      <span>Registered</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (list.id) {
                          handleEventRegister(undefined, String(list.id));
                        }
                      }}
                      className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-xs cursor-pointer shrink-0"
                    >
                      <span>RSVP Now</span>
                    </button>
                  )}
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

export default Events;
