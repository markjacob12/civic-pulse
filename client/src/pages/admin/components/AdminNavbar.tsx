import { Plus, Radio, ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import IndicatorEmergencyAlret from "../emergencyAlerts/IndicatorEmergencyAlret";

const AdminNavbar = () => {
  const location = useLocation();

  const getPageTitle = (pathname: string) => {
    switch (pathname.toLocaleLowerCase()) {
      case "/dashboard":
        return "Dashboard Overview";
      case "/announcements":
        return "Announcement";
      case "/announcements-form":
        return "Create Announcement";
      case "/communityevents":
        return "CommunityEvents";
      case "/communityevents-form":
        return "Community Event Form";
      case "/communityreports":
        return "Community Report";
      case "/evacuation-center-dashboard":
        return "Evacuation Center Dashboard";
      case "/evacuation-center-map":
        return "Evacuation Center Map";
      case "/emergency-alrets":
        return "Emergency Alrets";
      case "/emergency-alrets-form":
        return "Emergency Alert Form";
      default:
        return "CivicPulse";
    }
  };
  return (
    <header className="min-h-20 bg-white border-b border-slate-200/80 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-500 font-medium">Administration</span>
        <ChevronRight size={16} className="text-slate-400 shrink-0" />
        <span className="text-slate-900 font-semibold tracking-tight">
          {getPageTitle(location.pathname)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <IndicatorEmergencyAlret />

        <Link
          to="/announcements-form"
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100/80 hover:bg-slate-200/80 rounded-xl transition-all duration-200 border border-slate-200 shadow-2xs active:scale-95"
        >
          <Plus size={16} className="text-slate-500" />
          <span>New Announcement</span>
        </Link>

        <Link
          to="/emergency-alrets-form"
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-all duration-200 shadow-md shadow-red-600/20 active:scale-95 cursor-pointer"
        >
          <Radio size={16} className="animate-pulse" />
          <span>Dispatch emergency alret</span>
        </Link>

        <div className="hidden md:block h-6 w-px bg-slate-200 mx-0.5" />
      </div>
    </header>
  );
};

export default AdminNavbar;
