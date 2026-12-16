import {
  PhoneCall,
  X,
  ShieldAlert,
  LifeBuoy,
  Flame,
  Ambulance,
} from "lucide-react";
import { useSystemSettings } from "../../../../hooks/useSystemSettings.hook";
import type { SystemSettingsApiResponse } from "../../../../types/systemSettings.type";
import { useEffect, useState } from "react";

interface RescueDispatchHotlineProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const RescueDispatchHotline = ({ onClose }: RescueDispatchHotlineProps) => {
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

  const hotlineAgencies = [
    {
      id: 1,
      name: "National Emergency Hotline",
      description:
        "Immediate dispatch for police, medical, and fire emergencies.",
      number: "911",
      icon: ShieldAlert,
      buttonStyle: "bg-red-50 hover:bg-red-100 text-red-600 border-red-200",
    },
    {
      id: 2,
      name: "Disaster Risk Reduction Office (MDRRMO)",
      description:
        "Flood rescues, evacuations, weather advisories & incident command.",
      number: systemSettingsData?.disaster_office_phone,
      icon: LifeBuoy,
      buttonStyle: "bg-blue-50 hover:bg-blue-100 text-blue-600 border-blue-200",
    },
    {
      id: 3,
      name: "Bureau of Fire Protection",
      description: "Fire response, hazmat control, and technical water rescue.",
      number: systemSettingsData?.bureau_of_fire_protection_phone,
      icon: Flame,
      buttonStyle:
        "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200",
    },
    {
      id: 4,
      name: "Emergency Medical Services & Ambulances",
      description: "Hospital trauma transport and basic life support dispatch.",
      number: systemSettingsData?.ambulance_trauma_ems_phone,
      icon: Ambulance,
      buttonStyle:
        "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200",
    },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-[#dc0000] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-white/15 shrink-0 mt-0.5">
              <span className="animate-ping absolute inline-flex h-5 w-5 rounded-full bg-white/40 opacity-75" />
              <PhoneCall className="relative w-4 h-4 text-white animate-bounce" />
            </div>

            <div className="flex flex-col gap-0.5">
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                Emergency Hotline Directory
              </h2>
              <p className="text-xs sm:text-sm text-red-100/90 leading-relaxed max-w-lg">
                Select an agency below to connect immediately with emergency
                dispatch.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-3.5 overflow-y-auto flex-1 bg-white">
          {hotlineAgencies.map((agency) => {
            const IconComponent = agency.icon;
            return (
              <div
                key={agency.id}
                className="rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <IconComponent className="w-5 h-5 text-slate-700" />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {agency.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-md">
                      {agency.description}
                    </p>
                    <p className="text-sm font-mono font-extrabold text-slate-800 pt-0.5 tracking-wide">
                      {agency.number}
                    </p>
                  </div>
                </div>

                <a
                  href="/https://ehotlines.e.gov.ph"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition shrink-0 cursor-pointer ${agency.buttonStyle}`}
                >
                  <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                  <span>Call Now</span>
                </a>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-200/80 flex items-center justify-between gap-4 shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Barangay San Lorenzo Command Center
          </span>
        </div>
      </div>
    </div>
  );
};

export default RescueDispatchHotline;
