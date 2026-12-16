import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Info,
  MapPin,
} from "lucide-react";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import { useEffect, useState } from "react";

const EmergencyAlretPreview = () => {
  const { getEmergencyAlret } = useEmergencyAlret();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

  useEffect(() => {
    const fetchEmergencyAlretData = async () => {
      try {
        const response = await getEmergencyAlret();
        setEmergencyAlretData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEmergencyAlretData();
  }, []);

  const getSeverityBadgeStyle = (severity?: string) => {
    switch (severity?.toLocaleLowerCase()) {
      case "critical":
        return "bg-red-600 text-white";
      case "high":
        return "bg-orange-600 text-white";
      case "moderate":
        return "bg-amber-500 text-white";
      case "advisory":
        return "bg-blue-600 text-white";
      default:
        return "bg-slate-700 text-white";
    }
  };
  return (
    <>
      <div className="lg:col-span-4 space-y-5">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Resident Feed Preview
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-red-50 border border-red-200/80 text-red-600 text-[11px] font-bold">
              LIVE PREVIEW
            </span>
          </div>

          {emergencyAlretData && emergencyAlretData.length > 0 ? (
            emergencyAlretData.map((list, index) => (
              <div
                key={index}
                className="rounded-2xl border border-red-200/80 bg-linear-to-b from-red-50/60 to-white p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide shrink-0 ${getSeverityBadgeStyle(
                      list.severity_level,
                    )}`}
                  >
                    <AlertTriangle size={12} className="shrink-0" />
                    <span>{list.severity_level || "Uncategorized"}</span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold truncate ${
                      list.status?.toLowerCase() === "resolved"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                        : list.status?.toLowerCase() === "new"
                          ? "bg-red-50 text-red-700 border border-red-200/80"
                          : "bg-slate-100 text-slate-600 border border-slate-200/70"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        list.status?.toLowerCase() === "resolved"
                          ? "bg-emerald-500"
                          : list.status?.toLowerCase() === "new"
                            ? "bg-red-500 animate-pulse"
                            : "bg-slate-400"
                      }`}
                    />
                    <span className="truncate">{list.status || "New"}</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 leading-snug capitalize">
                    {list.emergency_alret_title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed capitalize">
                    {list.emergency_description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70 space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <MapPin
                      size={13}
                      className="text-red-500 shrink-0 capitalize"
                    />
                    <span className="capitalize">{list.affected_areas}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <Building2 size={13} className="text-blue-600 shrink-0" />
                    <span className="capitalize">
                      {list.recommended_evacaution_center}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-14 sm:p-20 text-center flex flex-col items-center justify-center shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mb-3.5">
                <CheckCircle2 size={24} strokeWidth={2.5} />
              </div>

              <h3 className="text-sm font-bold text-slate-900">
                No Active Emergency Alerts
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1 max-w-md">
                There are currently no emergency alerts to display in this view.
              </p>
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4 flex items-start gap-3">
          <Info size={17} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-amber-900">
              Broadcast Verification Notice
            </h4>
            <p className="text-[11px] font-medium text-amber-800/90 leading-relaxed">
              Publishing an alert immediately notifies all active residents in
              the affected area. Double-check shelter capacity and evacuation
              routes before dispatching.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmergencyAlretPreview;
