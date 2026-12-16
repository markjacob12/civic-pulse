import { Link } from "react-router-dom";
import HeroBanner from "../../assets/HeroBanner.png";
import { useSystemSettings } from "../../hooks/useSystemSettings.hook";
import type { SystemSettingsApiResponse } from "../../types/systemSettings.type";
import { Megaphone, AlertOctagon, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";

const ClientsDashboard = () => {
  const { getSystemSettingsData } = useSystemSettings();
  const [systemSettingsData, setSystemSettingsData] =
    useState<SystemSettingsApiResponse | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchSystemSettingsData = async () => {
      try {
        const respond = await getSystemSettingsData();

        const payload = respond?.data ?? respond;
        const settings = Array.isArray(payload) ? payload[0] : payload;

        if (isMounted && settings) {
          setSystemSettingsData(settings);
        }
      } catch (error) {
        console.error("Failed to fetch system settings:", error);
        throw error;
      }
    };
    fetchSystemSettingsData();

    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <div className="w-full">
      <div
        className="relative w-full bg-cover bg-center py-36 sm:py-40 px-4 sm:px-6 lg:px-8 border-b border-slate-800"
        style={{ backgroundImage: `url(${HeroBanner})` }}
      >
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px]" />

        <div className="relative max-w-6xl mx-auto flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1 text-xs font-medium text-slate-300 shadow-sm mb-6">
            <ShieldAlert size={14} className="text-blue-400" />
            <span className="capitalize">
              Official Civic Portal —
              {systemSettingsData?.community_jurisdiction_name ||
                "Your Community"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
            Community Announcement & Emergency Alert Hub
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Real-time safety broadcasts, municipal advisories, community
            assemblies, and neighborhood services for{" "}
            <span className="capitalize">
              {systemSettingsData?.community_jurisdiction_name ||
                "Your Community"}
            </span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/community-announcement"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition cursor-pointer active:scale-95"
            >
              <Megaphone size={15} />
              <span>Announcements</span>
            </Link>

            <Link
              to="/alrets-and-advisories"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-md shadow-rose-600/20 transition cursor-pointer active:scale-95"
            >
              <AlertOctagon size={15} />
              <span>Emergency Alerts</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsDashboard;
