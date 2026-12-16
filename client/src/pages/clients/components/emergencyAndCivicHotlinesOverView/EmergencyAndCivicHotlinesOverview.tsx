import { useEffect, useState } from "react";
import { Phone, ShieldAlert, Flame, Ambulance, Building2 } from "lucide-react";
import RescueDispatchHotline from "../rescueDispatchHotline.tsx/RescueDispatchHotline";
import { useSystemSettings } from "../../../../hooks/useSystemSettings.hook";
import type { SystemSettingsApiResponse } from "../../../../types/systemSettings.type";

const EmergencyAndCivicHotlinesOverview = () => {
  const { getSystemSettingsData } = useSystemSettings();
  const [systemSettingsData, setSystemSettingsData] =
    useState<SystemSettingsApiResponse | null>(null);
  const [isOpenRescueHotlines, setIsOpenRescueHotlines] = useState(false);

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

  const hotlinesData = [
    {
      id: 1,
      name: "Disaster Risk Reduction Office (MDRRMO)",
      number: systemSettingsData?.disaster_office_phone,
      icon: <ShieldAlert size={16} className="text-blue-600" />,
    },
    {
      id: 2,
      name: "Bureau of Fire Protection",
      number: systemSettingsData?.bureau_of_fire_protection_phone,
      icon: <Flame size={16} className="text-amber-600" />,
    },
    {
      id: 3,
      name: "Emergency Medical Services (EMS)",
      number: systemSettingsData?.ambulance_trauma_ems_phone,
      icon: <Ambulance size={16} className="text-rose-600" />,
    },
    {
      id: 4,
      name: "Civic Police Sub-Precinct",
      number: systemSettingsData?.police_precinct_desk_phone,
      icon: <Building2 size={16} className="text-indigo-600" />,
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
          EMERGENCY & CIVIC HOTLINES
        </h3>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/60 text-[10px] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          24/7 ACTIVE
        </span>
      </div>

      <div className="space-y-3">
        {hotlinesData.map((hotline) => (
          <div
            key={hotline.id}
            className="flex items-center justify-between p-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shadow-sm shrink-0">
                {hotline.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                  {hotline.name}
                </h4>
                <p className="text-[11px] text-slate-500 font-medium">
                  {hotline.number}
                </p>
              </div>
            </div>

            <a
              href={`tel:${hotline.number}`}
              className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-200 shadow-xs transition shrink-0"
              title="Call Hotline"
            >
              <Phone size={14} />
            </a>
          </div>
        ))}
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={() => setIsOpenRescueHotlines(true)}
          className="w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition shadow-sm cursor-pointer"
        >
          <span>OPEN FULL EMERGENCY DIRECTORY</span>
        </button>
      </div>
      {isOpenRescueHotlines && (
        <RescueDispatchHotline onClose={() => setIsOpenRescueHotlines(false)} />
      )}
    </div>
  );
};

export default EmergencyAndCivicHotlinesOverview;
