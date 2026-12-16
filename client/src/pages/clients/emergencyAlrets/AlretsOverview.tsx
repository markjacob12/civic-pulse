import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertTriangle, ChevronRight, PhoneCall } from "lucide-react";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import RescueDispatchHotline from "../components/rescueDispatchHotline.tsx/RescueDispatchHotline";

const AlretsOverview = () => {
  const navigate = useNavigate();
  const { getEmergencyAlret } = useEmergencyAlret();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);
  const [viewRescueDispatchHolne, setViewRescueDispatchHotline] =
    useState(false);

  useEffect(() => {
    const fetchEmergencyAlretData = async () => {
      try {
        const respond = await getEmergencyAlret();
        setEmergencyAlretData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEmergencyAlretData();
  }, []);

  const activeEmergencyAlret = emergencyAlretData.filter(
    (list) => list.status.toLocaleLowerCase() === "active",
  );
  const handleViewFullAlret = (id: string | null) => {
    if (!id) return;
    navigate(`/view-full-alret/${id}`);
  };

  return (
    <>
      {emergencyAlretData.filter(
        (list) => list.status?.toLowerCase() === "active",
      ).length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0" />
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                Active Emergency Alerts ({activeEmergencyAlret.length})
              </h2>
            </div>

            <Link
              to="/alrets-and-advisories"
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-rose-600 hover:text-rose-700 shrink-0 cursor-pointer"
            >
              <span>View Alert Center</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {emergencyAlretData
              .filter((list) => list.status?.toLowerCase() === "active")
              .map((list, index) => {
                const isCritical = list.severity_level
                  ?.toLowerCase()
                  .includes("critical");
                const isHigh = list.severity_level
                  ?.toLowerCase()
                  .includes("high");

                return (
                  <div
                    key={index}
                    className={`rounded-xl border bg-white p-4 space-y-3.5 transition-colors ${
                      isCritical
                        ? "border-red-200/90"
                        : isHigh
                          ? "border-amber-200/90"
                          : "border-blue-200/90"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-extrabold uppercase tracking-wide ${
                            isCritical
                              ? "bg-red-50 border-red-200 text-red-700"
                              : isHigh
                                ? "bg-amber-50 border-amber-200 text-amber-800"
                                : "bg-blue-50 border-blue-200 text-blue-800"
                          }`}
                        >
                          <AlertTriangle
                            className={`w-3 h-3 shrink-0 ${
                              isCritical
                                ? "text-red-600"
                                : isHigh
                                  ? "text-amber-600"
                                  : "text-blue-600"
                            }`}
                          />
                          <span>{list.severity_level}</span>
                        </span>

                        <span className="text-[11px] text-slate-400">
                          Issued:{" "}
                          {list.created_at
                            ? new Date(list.created_at).toLocaleTimeString(
                                "en-US",
                                {
                                  hour: "numeric",
                                  minute: "2-digit",
                                  hour12: true,
                                },
                              )
                            : "--"}
                        </span>
                      </div>

                      <span
                        className={`text-[11px] font-semibold ${
                          isCritical
                            ? "text-red-600"
                            : isHigh
                              ? "text-amber-700"
                              : "text-blue-700"
                        }`}
                      >
                        Status: {list.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-slate-900 leading-snug capitalize">
                        {list.emergency_alret_title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {list.emergency_description}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold text-slate-700 capitalize">
                        Affected Zones:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-md capitalize bg-slate-100 border border-slate-200/80 text-[11px] font-medium text-slate-600">
                          {list.affected_areas}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`rounded-xl border p-3 space-y-1.5 ${
                        isCritical
                          ? "bg-rose-50/60 border-rose-100"
                          : isHigh
                            ? "bg-amber-50/60 border-amber-100"
                            : "bg-blue-50/60 border-blue-100"
                      }`}
                    >
                      <p className="text-[11px] font-extrabold text-slate-900">
                        Direct Actions:
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-700 leading-relaxed">
                        <li>
                          Remain indoors and disconnect basement electrical
                          appliances.
                        </li>
                        <li>
                          Follow designated evacuation routes toward Central
                        </li>
                        <li>
                          Keep mobile devices charged and monitor CivicPulse
                          official updates.
                        </li>
                      </ol>
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleViewFullAlret(list.id)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-2.5 rounded-lg transition cursor-pointer ${
                          isCritical
                            ? "bg-red-600 hover:bg-red-700"
                            : isHigh
                              ? "bg-amber-600 hover:bg-amber-700"
                              : "bg-blue-600 hover:bg-blue-700"
                        }`}
                      >
                        <span>VIEW EVACUATION PLAN</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setViewRescueDispatchHotline(true)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/90 text-xs font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-red-600 shrink-0" />
                        <span>Rescue Dispatch</span>
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>

          {viewRescueDispatchHolne && (
            <RescueDispatchHotline
              onClose={() => setViewRescueDispatchHotline(false)}
            />
          )}
        </div>
      )}
    </>
  );
};

export default AlretsOverview;
