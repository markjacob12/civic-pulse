import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useEvacuationCenter } from "../../../../hooks/useEvacuationCenter.hook";
import type { EvacuationCenterApiResponse } from "../../../../types/evacuationCenter.type";

const AvailableCentersCards = () => {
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

  const activeEvacutionCenters = evacuationCentersData.filter(
    (list) => list.operation_status === "Available",
  );

  const almostFullEvacuationCenters = evacuationCentersData.filter(
    (list) => list.operation_status === "Almost Full",
  );
  return (
    <>
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 relative group hover:shadow-md transition-all">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Available Centers
          </span>
          <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <CheckCircle2 size={18} />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-slate-900">
            {activeEvacutionCenters.length}
          </span>
          <span className="text-xs font-semibold text-emerald-600">
            ready for evacuees
          </span>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600">
          <span>Almost Full Centers</span>
          <span className="font-bold text-amber-600">
            {almostFullEvacuationCenters.length}
          </span>
        </div>
      </div>
    </>
  );
};

export default AvailableCentersCards;
