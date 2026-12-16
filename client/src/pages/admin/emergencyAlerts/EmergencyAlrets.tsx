import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2, Radio } from "lucide-react";
import EmergencyAlretTable from "./EmergencyAlretTable";

import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import { useEffect, useMemo, useState } from "react";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";

const EmergencyAlrets = () => {
  const {
    getEmergencyAlret,
    updateResolveEmergencyAlret,
    deleteEmergencyAlret,
  } = useEmergencyAlret();
  const [currentTab, setCurrentTab] = useState("Active");
  const [isLoading, setIsLoading] = useState(false);
  const [successfullyMessage, setSuccessfullyMessage] = useState(false);
  const [unsuccessfullyMessage, setUnsuccessfullyMessage] = useState(false);
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

  const fetchEmergencyAlretData = async () => {
    try {
      const response = await getEmergencyAlret();
      setEmergencyAlretData(response ?? []);
    } catch (error) {
      console.error("Failed to fetch emergency alerts:", error);
      throw error;
    }
  };

  useEffect(() => {
    fetchEmergencyAlretData();
  }, []);

  const filterEmergencyAlretDataStatus = useMemo(() => {
    let result = emergencyAlretData;

    if (currentTab.toLocaleLowerCase() !== "all emergency alret") {
      result = result.filter((list) => {
        const status = (list.status || "").toLocaleLowerCase();
        return status === currentTab.toLocaleLowerCase();
      });
    }
    return result;
  }, [emergencyAlretData, currentTab]);

  const handleUpdateEmergencyAlret = async (emergencyId: string) => {
    setIsLoading(true);
    try {
      await updateResolveEmergencyAlret(emergencyId, { status: "Resolved" });
      await fetchEmergencyAlretData();
      setSuccessfullyMessage(true);
      setTimeout(() => {
        setSuccessfullyMessage(false);
      }, 4000);
    } catch (error) {
      console.error("Failed to update emergency alert:", error);
      setUnsuccessfullyMessage(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEmergencyAlret = async (emergencyId: string) => {
    if (!emergencyId) return;
    setIsLoading(true);
    try {
      await deleteEmergencyAlret(emergencyId);
      setEmergencyAlretData((prev) =>
        prev.filter((list) => list.id !== emergencyId),
      );
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50/60 py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="pb-4 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Radio size={21} className="text-red-600 shrink-0" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Emergency Broadcast Center
              </h1>
            </div>
            <p className="text-[13px] text-slate-500 font-medium">
              Dispatch municipal alarms, issue mandatory evacuations, and update
              operational emergency protocols.
            </p>
          </div>

          <Link
            to="/emergency-alrets-form"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wide shadow-xs transition-colors shrink-0"
          >
            <Radio size={15} />
            <span>Dispatch New Emergency Alert</span>
          </Link>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
          {["Active", "Resolved", "All Emergency Alret"].map((statusOption) => {
            const isActive = currentTab === statusOption;
            return (
              <button
                type="button"
                onClick={() => setCurrentTab(statusOption)}
                key={statusOption}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-red-600 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {statusOption}
              </button>
            );
          })}
        </div>

        <EmergencyAlretTable
          filterEmergencyAlretDataStatus={filterEmergencyAlretDataStatus}
          onResolve={handleUpdateEmergencyAlret}
          onDelete={handleDeleteEmergencyAlret}
          isLoading={isLoading}
        />

        {successfullyMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 w-full max-w-sm px-4 py-3.5 rounded-2xl bg-white border border-emerald-200 shadow-lg shadow-slate-900/5 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <CheckCircle2 size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900">Success</p>
              <p className="text-xs font-medium text-slate-600 truncate">
                {successfullyMessage}
              </p>
            </div>
          </div>
        )}

        {unsuccessfullyMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 w-full max-w-sm px-4 py-3.5 rounded-2xl bg-white border border-rose-200 shadow-lg shadow-slate-900/5 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-rose-50 text-rose-600 shrink-0">
              <AlertCircle size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900">Action Failed</p>
              <p className="text-xs font-medium text-slate-600 truncate">
                {unsuccessfullyMessage}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyAlrets;
