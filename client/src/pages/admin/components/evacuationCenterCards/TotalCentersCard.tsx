import { Building2 } from "lucide-react";
import { useEvacuationCenter } from "../../../../hooks/useEvacuationCenter.hook";
import type { EvacuationCenterApiResponse } from "../../../../types/evacuationCenter.type";
import { useEffect, useState } from "react";
const TotalCentersCard = () => {
  const { getEvacuationCenterDataAdmin } = useEvacuationCenter();
  const [evacuationCentersData, setEvacuationCentersData] = useState<
    EvacuationCenterApiResponse[]
  >([]);

  useEffect(() => {
    const fetchEvacutionCentersData = async () => {
      try {
        const respond = await getEvacuationCenterDataAdmin();
        setEvacuationCentersData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEvacutionCentersData();
  }, []);
  return (
    <>
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 relative group hover:shadow-md transition-all">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Total Centers
          </span>
          <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
            <Building2 size={18} />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-slate-900">
            {evacuationCentersData.length}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            facilities registered
          </span>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600">
          <span>Capacity Utilization</span>
          <span className="font-bold text-blue-600">48%</span>
        </div>
      </div>
    </>
  );
};

export default TotalCentersCard;
