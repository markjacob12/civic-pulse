import { useEffect, useState } from "react";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const EmergencyAlretMessage = () => {
  const { getEmergencyAlret } = useEmergencyAlret();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

  useEffect(() => {
    const fetchEmergenyAlretData = async () => {
      try {
        const respond = await getEmergencyAlret();
        setEmergencyAlretData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEmergenyAlretData();
  }, []);
  return (
    <>
      {emergencyAlretData
        .filter((list) => (list.status || "").toLocaleLowerCase() === "active")
        .map((list, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl border-2 border-red-500/80 p-5 sm:p-6 shadow-2xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-red-100/80">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600 ring-4 ring-red-50" />
                </span>

                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Active Incident Broadcast in Progress
                </h2>
              </div>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-linear-to-r from-red-50 to-rose-50 border border-red-200/80 text-red-600 text-[10px] font-bold uppercase tracking-wider shadow-2xs w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span>DISPATCHED TO ALL CIVIC CHANNELS</span>
              </span>
            </div>

            <div className="rounded-2xl bg-red-50/45 border border-red-200/70 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white border border-red-200 text-red-600 text-[10px] font-bold uppercase tracking-wide">
                    <AlertCircle size={12} />
                    <span>{list.severity_level}</span>
                  </span>

                  <span className="text-[11px] font-medium text-slate-500">
                    {}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 capitalize">
                    {list.emergency_alret_title}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 leading-relaxed capitalize">
                    {list.emergency_description}
                  </p>
                </div>

                <p className="text-[11px] font-medium text-slate-500 pt-0.5">
                  <span className="font-semibold text-slate-600 ">
                    Affected:
                  </span>{" "}
                  <span className="capitalize">{list.affected_areas}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  to="/emergency-alrets"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <CheckCircle2 size={14} />
                  <span>View Emergency Report</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default EmergencyAlretMessage;
