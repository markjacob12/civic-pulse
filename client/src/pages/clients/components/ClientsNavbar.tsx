import { Link, NavLink } from "react-router-dom";
import { PhoneCall, Bell, ChevronDown, Menu, X } from "lucide-react";
import UserProfileDropdown from "../userProfileDropdown/UserProfileDropdown";
import { useEffect, useState } from "react";
import { useAuthActions } from "../../../hooks/useAuth.hook";
import type { CurrentUserDataApiResponse } from "../../../types/auth.types";
import EmergencyAlretNotification from "../emergencyAlrets/EmergencyAlretNotification";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";

const ClientsNavbar = () => {
  const { getCurrentUser } = useAuthActions();
  const { getEmergencyAlret } = useEmergencyAlret();
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentUserData, setCurrentUserData] =
    useState<CurrentUserDataApiResponse | null>(null);
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

  const handleOpen = () => {
    setIsProfileOpen((prev) => !prev);
    setIsOpenMenu(false);
  };

  const handleToggleMenu = () => {
    setIsOpenMenu((prev) => !prev);
    setIsProfileOpen(false);
  };

  const closeMenus = () => {
    setIsOpenMenu(false);
    setIsProfileOpen(false);
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUserData(response);
      } catch (error) {
        console.error(error);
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

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap px-3 py-2 text-xs font-semibold rounded-lg transition ${
      isActive
        ? "text-blue-600 bg-blue-50/70"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3.5 py-2.5 text-sm font-semibold rounded-xl transition ${
      isActive
        ? "text-blue-600 bg-blue-50"
        : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <EmergencyAlretNotification />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        <Link
          to="/community-portal"
          onClick={closeMenus}
          className="flex shrink-0 items-center space-x-2 sm:space-x-2.5 group cursor-pointer"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-blue-600 text-xs sm:text-sm text-white font-bold shadow-sm shadow-blue-600/30 group-hover:bg-blue-700 transition">
            CP
          </div>
          <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900">
            CivicPulse
          </span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-1">
          <NavLink to="/overview" className={desktopLinkClass}>
            Overview
          </NavLink>
          <NavLink to="/community-announcement" className={desktopLinkClass}>
            Announcements
          </NavLink>
          <NavLink to="/alrets-and-advisories" className={desktopLinkClass}>
            Emergency Alerts
          </NavLink>
          <NavLink to="/community-events" className={desktopLinkClass}>
            Events
          </NavLink>
          <NavLink to="/report-community-issue" className={desktopLinkClass}>
            Report Issue
          </NavLink>
        </nav>

        <div className="flex shrink-0 items-center space-x-1.5 sm:space-x-2.5 lg:space-x-3">
          <Link
            to="/emergencyAlerts"
            onClick={closeMenus}
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition shadow-xs cursor-pointer"
          >
            <PhoneCall
              size={14}
              className="text-rose-600 animate-pulse shrink-0"
            />
            <span>Emergency: 911</span>
          </Link>

          <Link
            to="/notification-center"
            onClick={closeMenus}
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
              className="flex items-center space-x-1.5 pl-1.5 sm:pl-2 border-l border-slate-200 hover:opacity-80 transition cursor-pointer"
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

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpenMenu}
            className="inline-flex lg:hidden items-center justify-center p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
          >
            {isOpenMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpenMenu && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white px-4 pt-3 pb-4 shadow-lg">
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            <NavLink
              to="/overview"
              onClick={closeMenus}
              className={mobileLinkClass}
            >
              Overview
            </NavLink>
            <NavLink
              to="/community-announcement"
              onClick={closeMenus}
              className={mobileLinkClass}
            >
              Announcements
            </NavLink>
            <NavLink
              to="/alrets-and-advisories"
              onClick={closeMenus}
              className={mobileLinkClass}
            >
              Emergency Alerts
            </NavLink>
            <NavLink
              to="/community-events"
              onClick={closeMenus}
              className={mobileLinkClass}
            >
              Events
            </NavLink>
            <NavLink
              to="/report-community-issue"
              onClick={closeMenus}
              className={mobileLinkClass}
            >
              Report Issue
            </NavLink>
          </nav>

          <div className="mt-3 pt-3 border-t border-slate-100 sm:hidden">
            <Link
              to="/emergencyAlerts"
              onClick={closeMenus}
              className="flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition shadow-xs"
            >
              <PhoneCall size={15} className="text-rose-600 animate-pulse" />
              <span>Emergency: 911</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default ClientsNavbar;
