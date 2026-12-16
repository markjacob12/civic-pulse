import { Link } from "react-router-dom";
import { Radio, Plus, Calendar } from "lucide-react";
import EmergencyAlretMessage from "./emergencyAlerts/EmergencyAlretMessage";
import RecentAnnouncements from "./RecentAnnouncements";
import RecentCitizeHazardReports from "./RecentCitizeHazardReports";
import ActiveEmergencyAlretCard from "./components/DashboardCards/ActiveEmergencyAlretCard";
import PublishAnnouncementsCard from "./components/DashboardCards/PublishAnnouncementsCard";
import RegisteredCitizensCard from "./components/DashboardCards/RegisteredCitizensCard";
import OpenIncidentReportsCard from "./components/DashboardCards/OpenIncidentReportsCard";
const Dashboard = () => {
  return (
    <>
      <div className="p-6 sm:p-8 space-y-6 bg-slate-50/50 min-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Emergency Command & Advisory Operations
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Real-time incident dispatch, citizen notification delivery, and
              municipal bulletin management.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/emergency-alrets-form"
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-500 rounded-2xl shadow-md shadow-red-600/20 transition cursor-pointer active:scale-95"
            >
              <Radio size={15} />
              <span>DISPATCH EMERGENCY ALRET</span>
            </Link>

            <Link
              to="/communityEvents-form"
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 rounded-2xl shadow-2xs transition cursor-pointer"
            >
              <Calendar size={15} className="text-slate-500" />
              <span>Add Event</span>
            </Link>
            <Link
              to="/announcements-form"
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-2xl shadow-md shadow-blue-600/20 transition cursor-pointer active:scale-95"
            >
              <Plus size={15} />
              <span>New Announcement</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ActiveEmergencyAlretCard />
          <PublishAnnouncementsCard />
          <RegisteredCitizensCard />
          <OpenIncidentReportsCard />
        </div>

        <div className="space-y-6">
          <EmergencyAlretMessage />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <RecentAnnouncements />
            </div>

            <div className="lg:col-span-5">
              <RecentCitizeHazardReports />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
