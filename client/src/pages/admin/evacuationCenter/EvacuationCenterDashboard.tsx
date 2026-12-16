import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useSystemSettings } from "../../../hooks/useSystemSettings.hook";
import type { SystemSettingsApiResponse } from "../../../types/systemSettings.type";
import EvacuationCenterMapStatus from "./EvacuationCenterMapStatus";
import EvacuationCenterShelterCapacity from "./EvacuationCenterShelterCapacity";
import TotalCentersCard from "../components/evacuationCenterCards/TotalCentersCard";
import AvailableCentersCards from "../components/evacuationCenterCards/AvailableCentersCards";
import FullCentersCards from "../components/evacuationCenterCards/FullCentersCards";
import ActiveAlretsCards from "../components/evacuationCenterCards/ActiveAlretsCards";

const EvacuationCenterDashboard = () => {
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
    <div className="space-y-6 pb-12">
      <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden border border-slate-200/80">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 tracking-wider uppercase">
              <span>Emergency Operations Command</span>
              <span>•</span>
              <span>{systemSettingsData?.community_jurisdiction_name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Evacuation Center Management Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
              Real-time status monitoring for disaster shelters, capacity
              utilization, and emergency alert broadcasts across all barangays
              of Rosario.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/evacuation-center-map"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 text-xs font-bold text-slate-700 transition-all cursor-pointer shadow-2xs"
            >
              Interactive Map
            </Link>
            <Link
              to="/evacuation-center=form"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white transition-all shadow-md shadow-red-600/20 cursor-pointer active:scale-95 no-underline"
            >
              <Plus size={16} strokeWidth={2.5} />
              Add Evacuation Center
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TotalCentersCard />
        <AvailableCentersCards />
        <FullCentersCards />
        <ActiveAlretsCards />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col">
          <EvacuationCenterMapStatus />
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <EvacuationCenterShelterCapacity />
        </div>
      </div>
    </div>
  );
};

export default EvacuationCenterDashboard;
