import { useEffect, useState } from "react";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";

const IndicatorEmergencyAlret = () => {
  const { getEmergencyAlret } = useEmergencyAlret();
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
  const activeEmergencyAlretCount = emergencyAlretData.reduce((acc, list) => {
    return (list.status || "").toLowerCase() === "active" ? acc + 1 : acc;
  }, 0);
  return (
    <>
      {activeEmergencyAlretCount > 0 && (
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-red-50/70 border border-red-200/90 text-red-600 text-xs font-bold tracking-wide w-fit">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
          </span>

          <span>{activeEmergencyAlretCount} Active Alerts</span>
        </div>
      )}
    </>
  );
};

export default IndicatorEmergencyAlret;
