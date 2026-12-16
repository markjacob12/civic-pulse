import { Link, NavLink } from "react-router-dom";
import { PhoneCall, Bell, ChevronDown } from "lucide-react";
import UserProfileDropdown from "../userProfileDropdown/UserProfileDropdown";
import { useEffect, useState } from "react";
import { useAuthActions } from "../../../hooks/useAuth.hook";
import type { CurrentUserDataApiResponse } from "../../../types/auth.types";
import EmergencyAlretNotification from "../emergencyAlrets/EmergencyAlretNotification";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";

const ClientsNavbar = ({}) => {
  const { getCurrentUser } = useAuthActions();
  const { getEmergencyAlret } = useEmergencyAlret();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentUserData, setCurrentUserData] =
    useState<CurrentUserDataApiResponse | null>(null);
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

  const handleOpen = () => {
    setIsProfileOpen((prev) => !prev);
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUserData(response);
      } catch (error) {
        console.error();
        throw error;
      }
    };
    fetchCurrentUser();
  }, []);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await getEmergencyAlret();
        setEmergencyAlretData(response ?? []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAlerts();
  }, []);

  const hasNotifications = emergencyAlretData.length > 0;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <EmergencyAlretNotification />
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <Link
              to="/community-portal"
              className="flex items-center space-x-2.5 group cursor-pointer"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold shadow-sm shadow-blue-600/30 group-hover:bg-blue-700 transition">
                CP
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                CivicPulse
              </span>
            </Link>
          </div>

          <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-1">
            <NavLink
              to="/overview"
              className={({ isActive }) =>
                `px-3 py-2 text-xs font-semibold rounded-lg transition ${
                  isActive
                    ? "text-blue-600 bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`
              }
            >
              Overview
            </NavLink>
            <NavLink
              to="/community-announcement"
              className={({ isActive }) =>
                `px-3 py-2 text-xs font-semibold rounded-lg transition ${
                  isActive
                    ? "text-blue-600 bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`
              }
            >
              Announcements
            </NavLink>
            <NavLink
              to="/alrets-and-advisories"
              className={({ isActive }) =>
                `px-3 py-2 text-xs font-semibold rounded-lg transition ${
                  isActive
                    ? "text-blue-600 bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`
              }
            >
              Emergency Alerts
            </NavLink>

            <NavLink
              to="/community-events"
              className={({ isActive }) =>
                `px-3 py-2 text-xs font-semibold rounded-lg transition ${
                  isActive
                    ? "text-blue-600 bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`
              }
            >
              Events
            </NavLink>
            <NavLink
              to="/report-community-issue"
              className={({ isActive }) =>
                `px-3 py-2 text-xs font-semibold rounded-lg transition ${
                  isActive
                    ? "text-blue-600 bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`
              }
            >
              Report Issue
            </NavLink>
          </nav>

          <div className="flex items-center space-x-3">
            <Link
              to="/emergencyAlerts"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition shadow-xs cursor-pointer"
            >
              <PhoneCall size={14} className="text-rose-600 animate-pulse" />
              <span>Emergency: 911</span>
            </Link>

            <Link
              to="/notification-center"
              className={`relative inline-flex items-center justify-center p-2 rounded-xl transition cursor-pointer ${
                hasNotifications
                  ? "text-rose-600 bg-rose-50/70 hover:bg-rose-100/80"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
              }`}
              title="Notifications"
            >
              <Bell size={18} />
              {hasNotifications && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={handleOpen}
                className="flex items-center space-x-2 pl-2 border-l border-slate-200 hover:opacity-80 transition cursor-pointer"
              >
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-sm shrink-0">
                  <span>
                    {currentUserData?.full_legal_name
                      ? currentUserData.full_legal_name
                          .trim()
                          .charAt(0)
                          .toUpperCase()
                      : "M"}
                  </span>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform duration-200 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProfileOpen && <UserProfileDropdown data={currentUserData} />}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default ClientsNavbar;
