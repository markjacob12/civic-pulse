import { AlertTriangle } from "lucide-react";
import { useEmergencyAlret } from "../../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../../types/emergencyAlret.type";
import { useEffect, useState } from "react";

const ActiveEmergencyAlretCard = () => {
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

  const activeEmergencyAlre = emergencyAlretData.filter(
    (list) => list.status === "Active",
  );
  return (
    <>
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Active Emergency Alerts
          </span>
          <div className="p-2.5 rounded-2xl bg-red-50 text-red-600 border border-red-100">
            <AlertTriangle size={18} />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-slate-900">
            {activeEmergencyAlre.length}
          </span>
        </div>
      </div>
    </>
  );
};

export default ActiveEmergencyAlretCard;
