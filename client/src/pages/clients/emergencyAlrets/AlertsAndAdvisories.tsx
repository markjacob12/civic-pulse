import {
  AlertCircle,
  Search,
  Compass,
  ChevronRight,
  MapPin,
  AlertTriangle,
  Info,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import { useNavigate } from "react-router-dom";
const AlertsAndAdvisories = () => {
  const { getEmergencyAlret } = useEmergencyAlret();
  const navigate = useNavigate();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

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

  const handleViewFullAlret = (id: string | null) => {
    if (!id) return;
    navigate(`/view-full-alret/${id}`);
  };

  const [currentTab, setCurrentTab] = useState("All Severities");
  const [search, setSearch] = useState("");

  const filterEmergencyAlretSeverityLevel = useMemo(() => {
    let result = emergencyAlretData;

    if (search.trim()) {
      result = result.filter((list) =>
        list.emergency_alret_title
          .toLocaleLowerCase()
          .includes(search.toLocaleLowerCase()),
      );
    }

    if (currentTab.toLowerCase() !== "all severities") {
      result = result.filter((list) => {
        const severity = (list.severity_level || "").toLowerCase();
        return severity === currentTab.toLowerCase();
      });
    }

    return result;
  }, [emergencyAlretData, search, currentTab]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="bg-[#0B1120] rounded-2xl p-6 md:p-8 text-white shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/60 text-red-400 text-xs font-medium mb-4">
            <AlertCircle className="w-3.5 h-3.5 text-red-500" />
            <span>Emergency Operations Center</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Emergency Alerts &amp; Public Safety Advisories
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl">
            Direct real-time broadcasts from municipal disaster risk management,
            flood monitoring sensors, and public health bureaus.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 md:p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by keywords, areas..."
                className="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>

          {[
            "All Severities",
            "Critical Emergency",
            "High Emergency",
            "Moderate",
          ].map((statusOption) => {
            const isActive = currentTab === statusOption;
            return (
              <button
                key={statusOption}
                onClick={() => setCurrentTab(statusOption)}
                type="button"
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                {statusOption}
              </button>
            );
          })}
        </div>

        <div className="bg-linear-to-r from-[#0F172A] via-[#131C38] to-[#172554] rounded-2xl p-5 md:px-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start md:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold tracking-wider uppercase">
                  Google Maps GPS Navigation
                </span>
              </div>
              <h2 className="text-base md:text-lg font-bold">
                Need Directions to an Evacuation Center?
              </h2>
              <p className="text-slate-300 text-xs mt-0.5">
                Access real-time Google Maps routing, live occupancy rates, and
                elevated flood-free safety corridors.
              </p>
            </div>
          </div>
        </div>

        {filterEmergencyAlretSeverityLevel.filter(
          (list) => list.status.toLocaleLowerCase() === "active",
        ).length > 0 ? (
          filterEmergencyAlretSeverityLevel
            .filter((list) => list.status.toLocaleLowerCase() === "active")
            .map((list, index) => {
              const severity = list.severity_level?.toLowerCase() || "critical";

              const severityTheme = severity.includes("critical")
                ? {
                    cardBorder: "border-red-300 border-l-red-600",
                    badge: "bg-red-50 text-red-600 border-red-200",
                    Icon: AlertCircle,
                  }
                : severity.includes("high")
                  ? {
                      cardBorder: "border-amber-300 border-l-amber-500",
                      badge: "bg-amber-50 text-amber-700 border-amber-200",
                      Icon: AlertTriangle,
                    }
                  : {
                      cardBorder: "border-blue-300 border-l-blue-600",
                      badge: "bg-blue-50 text-blue-700 border-blue-200",
                      Icon: Info,
                    };

              const SeverityIcon = severityTheme.Icon;

              return (
                <div key={list.id ?? index} className="space-y-4">
                  <div
                    className={`bg-white rounded-2xl p-5 md:p-6 border border-l-4 shadow-xs relative overflow-hidden ${severityTheme.cardBorder}`}
                  >
                    <div className="flex flex-col lg:flex-row justify-between gap-6">
                      <div className="flex-1 space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide border ${severityTheme.badge}`}
                          >
                            <SeverityIcon className="w-3.5 h-3.5 shrink-0" />
                            {list.severity_level
                              ? list.severity_level
                              : "CRITICAL EMERGENCY"}
                          </span>

                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-red-600 border border-red-200 text-[11px] font-bold uppercase tracking-wide">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                            {list.status}
                          </span>

                          <span className="text-xs text-slate-400">
                            {list.created_at
                              ? `Issued: ${new Date(
                                  list.created_at,
                                ).toLocaleTimeString("en-US", {
                                  hour: "numeric",
                                  minute: "2-digit",
                                  hour12: true,
                                })}`
                              : "Issued: --"}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-xl font-extrabold text-slate-900 capitalize">
                            {list.emergency_alret_title}
                          </h3>
                          <p className="text-sm text-slate-600 mt-1 capitalize">
                            {list.emergency_description}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-bold text-slate-800 mb-2">
                            Affected Locations:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="capitalize inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-xs text-slate-700 font-medium">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              {list.affected_areas}
                            </span>
                          </div>
                        </div>

                        <div className="bg-slate-50/90 border border-slate-200/80 rounded-xl p-4">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-2">
                            Emergency Instructions:
                          </p>
                          <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600">
                            <li>
                              Remain indoors and disconnect electrical
                              appliances
                            </li>
                            <li>
                              Follow designated evacuation routes toward center
                            </li>
                          </ol>
                          <button
                            type="button"
                            onClick={() => handleViewFullAlret(list.id)}
                            className="mt-2.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            + more instructions in detailed view →
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-start gap-2.5 shrink-0 lg:w-48">
                        <button
                          type="button"
                          onClick={() => handleViewFullAlret(list.id)}
                          className="inline-flex items-center justify-center gap-1.5 bg-[#0B1120] hover:bg-slate-800 text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors w-full cursor-pointer"
                        >
                          View Full Alert
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
        ) : (
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 text-center text-xs text-slate-500">
            No active emergency alerts at this time.
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsAndAdvisories;
