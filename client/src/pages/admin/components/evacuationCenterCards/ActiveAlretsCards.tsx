import { ChevronRight, ShieldAlert } from "lucide-react";
import { useEmergencyAlret } from "../../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../../types/emergencyAlret.type";
import { useEffect, useState } from "react";
const ActiveAlretsCards = () => {
  const { getEmergencyAlret } = useEmergencyAlret();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);

  useEffect(() => {
    const fetchActiveStatus = async () => {
      try {
        const respond = await getEmergencyAlret();
        setEmergencyAlretData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchActiveStatus();
  }, []);

  const emergencyActiveStatus = emergencyAlretData.filter(
    (list) => list.status === "Active",
  );
  return (
    <>
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 relative group hover:shadow-md transition-all">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Active Alerts
          </span>
          <div className="p-2.5 rounded-2xl bg-red-50 text-red-600 border border-red-100">
            <ShieldAlert size={18} />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-red-600">
            {emergencyActiveStatus.length}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            live emergency broadcasts
          </span>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
          <a
            href="#manage"
            className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1"
          >
            Manage Alerts <ChevronRight size={13} />
          </a>
          <span className="text-[10px] text-slate-400 uppercase font-bold">
            PAGASA synced
          </span>
        </div>
      </div>
    </>
  );
};

export default ActiveAlretsCards;
