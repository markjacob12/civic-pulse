import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Megaphone } from "lucide-react";
import { useEmergencyAlret } from "../../../../hooks/useEmergencyAlret.hook";
import { useAnnouncement } from "../../../../hooks/useAnnouncement.hook";
import { useCommunityEvents } from "../../../../hooks/useCommunityEvents.hook";
import type { EmergencyAlretApiResponse } from "../../../../types/emergencyAlret.type";
import type { AnnouncementResponseApi } from "../../../../types/announcement.type";
import type { CommunityEventApiResponse } from "../../../../types/communityEvents.types";

const NotificationCenter = () => {
  const { getEmergencyAlret } = useEmergencyAlret();
  const { getAnnouncement } = useAnnouncement();
  const { getCommunityEvents } = useCommunityEvents();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);
  const [announcementData, setAnnouncementData] = useState<
    AnnouncementResponseApi[]
  >([]);
  const [communityEventsData, setCommunityEventsData] = useState<
    CommunityEventApiResponse[]
  >([]);

  useEffect(() => {
    const fetchEmergencyAlretData = async () => {
      try {
        const respond = await getEmergencyAlret();
        setEmergencyAlretData(respond);
      } catch (error) {
        console.error(error);
      }
    };
    fetchEmergencyAlretData();
  }, []);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const respond = await getAnnouncement();
        setAnnouncementData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchAnnouncementData();
  }, []);

  useEffect(() => {
    const fetchCommunityEvents = async () => {
      try {
        const respond = await getCommunityEvents();
        setCommunityEventsData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchCommunityEvents();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="pb-5 border-b border-slate-200/80 space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Notification Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time emergency alarms, municipal bulletins, and report updates
            dispatched to your account.
          </p>
        </div>

        <div className="space-y-3">
          <div className="space-y-3">
            {emergencyAlretData && emergencyAlretData.length > 0 ? (
              emergencyAlretData.map((list, index) => {
                const isCritical = list.severity_level
                  ?.toLowerCase()
                  .includes("critical");
                const isHigh = list.severity_level
                  ?.toLowerCase()
                  .includes("high");

                return (
                  <div
                    key={list.id ?? index}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex items-start justify-between gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                          isCritical
                            ? "bg-red-50 border-red-200 text-red-600"
                            : isHigh
                              ? "bg-amber-50 border-amber-200 text-amber-600"
                              : "bg-blue-50 border-blue-200 text-blue-600"
                        }`}
                      >
                        <AlertTriangle className="w-4 h-4" />
                      </div>

                      <div className="space-y-1 min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold text-slate-900 uppercase tracking-tight">
                          {list.severity_level}: {list.emergency_alret_title}
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 capitalize">
                          {list.emergency_description}
                        </p>

                        <div className="pt-1 flex items-center gap-3 text-xs">
                          <span className="text-slate-400">
                            {list.created_at
                              ? new Date(list.created_at).toLocaleTimeString(
                                  "en-US",
                                  {
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hour12: true,
                                  },
                                )
                              : "Just now"}
                          </span>

                          <Link
                            to={`/view-full-alret/${list.id}`}
                            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            <span>Open Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center text-sm text-slate-500">
                No notifications available.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {announcementData && announcementData.length > 0
            ? announcementData.map((list, index) => {
                return (
                  <div
                    key={list.id ?? index}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex items-start justify-between gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Megaphone className="w-4 h-4" />
                      </div>

                      <div className="space-y-1 min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold text-slate-900 uppercase tracking-tight">
                          {list.announcement_title}
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 capitalize">
                          {list.executive_summary}
                        </p>

                        <div className="pt-1 flex items-center gap-3 text-xs">
                          <span className="text-slate-400">
                            {list.created_at
                              ? new Date(list.created_at).toLocaleTimeString(
                                  "en-US",
                                  {
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hour12: true,
                                  },
                                )
                              : "Just now"}
                          </span>

                          <Link
                            to={`/read-more/${list.id}`}
                            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            <span>Open Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            : null}
        </div>

        <div className="space-y-3">
          {communityEventsData && communityEventsData.length > 0
            ? communityEventsData.map((list, index) => {
                return (
                  <div
                    key={list.id ?? index}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex items-start justify-between gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Megaphone className="w-4 h-4" />
                      </div>

                      <div className="space-y-1 min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold text-slate-900 uppercase tracking-tight">
                          {list.eventtitle}
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 capitalize">
                          {list.description}
                        </p>

                        <div className="pt-1 flex items-center gap-3 text-xs">
                          <span className="text-slate-400">
                            {list.created_at
                              ? new Date(list.created_at).toLocaleTimeString(
                                  "en-US",
                                  {
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hour12: true,
                                  },
                                )
                              : "Just now"}
                          </span>

                          <Link
                            to={`/read-more/${list.id}`}
                            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            <span>Open Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            : null}
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
