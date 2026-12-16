import { useEffect, useState } from "react";
import { Users, CheckCircle2, ArrowRight } from "lucide-react";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";
import { Link } from "react-router-dom";

const EvacuationCenterShelterCapacity = () => {
  const { getEvacuationCenterDataAdmin } = useEvacuationCenter();
  const [evacuationCenterData, setEvacuationCenter] = useState<
    EvacuationCenterApiResponse[]
  >([]);

  useEffect(() => {
    const fetchEvacuationCenterData = async () => {
      try {
        const responde = await getEvacuationCenterDataAdmin();
        setEvacuationCenter(responde);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEvacuationCenterData();
  }, []);

  const totalCurrentOccupancy = evacuationCenterData.reduce(
    (acc, list) => acc + (Number(list.current_occupancy) || 0),
    0,
  );

  const totalMaxCapacity = evacuationCenterData.reduce(
    (acc, list) => acc + (Number(list.maxinum_capacity) || 0),
    0,
  );

  const occupancyPercent =
    totalMaxCapacity > 0
      ? Math.min(
          Math.round((totalCurrentOccupancy / totalMaxCapacity) * 100),
          100,
        )
      : 0;
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between space-y-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-slate-600" />
            <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">
              Municipal Shelter Capacity
            </h2>
          </div>

          <span className="font-mono text-xs sm:text-sm font-extrabold text-slate-800">
            {evacuationCenterData.length} / 1000
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">
              Total Evacuees Sheltered
            </span>
            <span className="font-bold text-slate-900">
              {occupancyPercent}% filled
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                occupancyPercent >= 90
                  ? "bg-rose-500"
                  : occupancyPercent >= 75
                    ? "bg-amber-500"
                    : "bg-blue-600"
              }`}
              style={{ width: `${occupancyPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
          OCCUPANCY BREAKDOWN
        </span>

        <div className="space-y-2.5 max-h-62.5 overflow-y-auto pr-1">
          {evacuationCenterData && evacuationCenterData.length > 0 ? (
            evacuationCenterData.map((list, index) => (
              <div
                key={index}
                className="p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <h3 className="text-xs font-bold text-slate-900 truncate capitalize">
                    {list.evacution_ceneter_name}
                  </h3>
                  <p className="text-[11px] text-slate-500 truncate capitalize">
                    {list.barngay}
                  </p>
                </div>

                <div className="flex flex-col items-end shrink-0 space-y-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-bold">
                    <CheckCircle2 size={11} />
                    {list.operation_status}
                  </span>

                  <span className="font-mono text-[11px] font-bold text-slate-600">
                    {list.current_occupancy} / {list.maxinum_capacity}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-6 text-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50">
              <p className="text-xs font-medium text-slate-400">
                No shelter breakdown data available.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100">
        <Link
          to="/evacuation-center-table"
          className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>View All Center Details</span>
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
};

export default EvacuationCenterShelterCapacity;
