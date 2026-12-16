import { AlertTriangle, CheckCircle2, Loader2, Trash2 } from "lucide-react";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";

interface EmergencyAlretTableProps {
  filterEmergencyAlretDataStatus: EmergencyAlretApiResponse[];
  onResolve: (emergencyId: string) => Promise<void> | void;
  isLoading: boolean;
  onDelete: (emergencyId: string) => void | Promise<void>;
}
const EmergencyAlretTable = ({
  filterEmergencyAlretDataStatus,
  onResolve,
  onDelete,
  isLoading,
}: EmergencyAlretTableProps) => {
  const getSeverityBadgeStyle = (severity?: string) => {
    switch (severity?.toLocaleLowerCase()) {
      case "critical emergency":
        return "bg-red-600 text-white";
      case "high emergency":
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
      {filterEmergencyAlretDataStatus &&
      filterEmergencyAlretDataStatus.length > 0 ? (
        <div className="space-y-4">
          {filterEmergencyAlretDataStatus.map((list, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border-2 border-red-500/80 p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-2.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide ${getSeverityBadgeStyle(
                      list.severity_level,
                    )}`}
                  >
                    <AlertTriangle size={12} />
                    <span>{list.severity_level || "Uncategorized"}</span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wide ${
                      list.status === "Resolved"
                        ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                        : "bg-rose-50 text-rose-600 border-rose-200"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        list.status === "Resolved"
                          ? "bg-emerald-500"
                          : "bg-rose-500 animate-pulse"
                      }`}
                    />
                    <span>{list.status}</span>
                  </span>

                  <span className="text-[11px] text-slate-400 font-medium">
                    {list.created_at
                      ? new Date(list.created_at).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })
                      : "Just now"}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900 capitalize">
                    {list.emergency_alret_title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed capitalize">
                    {list.emergency_description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Affected Zones:
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/70 text-[11px] font-semibold text-slate-700 capitalize">
                    {list.affected_areas}
                  </span>
                </div>
              </div>

              <div className="flex flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-2.5 shrink-0">
                {list.status?.toLowerCase() === "resolved" ? null : (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => list.id && onResolve(list.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-600/70 disabled:cursor-not-allowed text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Resolving...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={14} />
                        <span>Deactivate & Resolve</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => onDelete(list.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-600/70 disabled:cursor-not-allowed text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-16 sm:p-20 text-center flex flex-col items-center justify-center shadow-2xs">
          <div className="w-13 h-13 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mb-3.5">
            <CheckCircle2 size={26} strokeWidth={2.5} />
          </div>

          <h2 className="text-sm font-bold text-slate-900">
            No Incidents in this Queue
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-md">
            There are currently no alerts corresponding to the selected filter
            tab.
          </p>
        </div>
      )}
    </>
  );
};

export default EmergencyAlretTable;
