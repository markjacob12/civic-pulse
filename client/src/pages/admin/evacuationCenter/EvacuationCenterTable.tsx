import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  MapPin,
  Plus,
  Building2,
} from "lucide-react";
import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";
import EvacuationCenterViewAll from "./EvacuationCenterViewAll";
import EvacuationCenterEdit from "./EvacuationCenterEdit";
import EvacuationCenterWarningDelete from "./EvacuationCenterWarningDelete";

const EvacuationCenterTable = () => {
  const { getEvacuationCenterDataAdmin, deleteEvacuationCenter } =
    useEvacuationCenter();
  const [selectEvacuationCenterId, setSelectEvacuationCenterId] = useState<
    string | null
  >(null);
  const [viewAllEvacuation, setViewAllEvacuation] = useState(false);
  const [viewEditForm, setViewEditForm] = useState(false);
  const [viewWaringDelete, setViewWaringDelete] = useState(false);
  const [evacuationCenterData, setEvacuationCenterData] = useState<
    EvacuationCenterApiResponse[]
  >([]);
  const [search, setSearch] = useState("");
  const [barangayFilter, setBarangayFilter] = useState("");
  const [currentTab, setCurrentTab] = useState("All");

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchEvacuationCenter = async () => {
      setIsLoading(true);
      try {
        const response = await getEvacuationCenterDataAdmin();
        setEvacuationCenterData(response);
      } catch (error) {
        console.error(error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvacuationCenter();
  }, []);

  const filterEvacuationCenterData = useMemo(() => {
    let result = evacuationCenterData;

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      result = result.filter(
        (list) =>
          (list.evacution_ceneter_name || "").toLowerCase().includes(q) ||
          (list.barngay || "").toLowerCase().includes(q) ||
          (list.complete_address || "").toLowerCase().includes(q) ||
          (list.contact_person || "").toLowerCase().includes(q),
      );
    }

    if (barangayFilter !== "" && barangayFilter !== "all barangay") {
      result = result.filter(
        (list) =>
          (list.barngay || "").toLowerCase() === barangayFilter.toLowerCase(),
      );
    }

    if (currentTab.toLowerCase() !== "all") {
      result = result.filter((list) => {
        const status = (list.operation_status || "").toLowerCase();
        return status === currentTab.toLowerCase();
      });
    }
    return result;
  }, [evacuationCenterData, search, currentTab, barangayFilter]);

  const handleViewAll = (id: string | undefined) => {
    if (!id) return;
    setSelectEvacuationCenterId(id);
    setViewAllEvacuation(true);
  };

  const handleViewEdit = (id: string | undefined) => {
    if (!id) return;
    setSelectEvacuationCenterId(id);
    setViewEditForm(true);
  };

  const handleViewWaringDelte = (id: string | undefined) => {
    if (!id) return;
    setSelectEvacuationCenterId(id);
    setViewWaringDelete(true);
  };

  const handleDelete = async (evacuationCenterId: string | null) => {
    if (!evacuationCenterId) return;
    setIsLoading(true);
    try {
      await deleteEvacuationCenter(evacuationCenterId);
      setViewWaringDelete(false);
      setEvacuationCenterData((prev) =>
        prev.filter((item) => item.id !== evacuationCenterId),
      );
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <div className="p-6 sm:p-8 space-y-6 bg-slate-50/50 min-h-screen">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600">
                <Building2 size={20} />
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Evacuation Centers Directory
              </h1>
            </div>
            <p className="text-xs text-slate-500 font-medium pl-11">
              Manage municipal shelters, monitor real-time capacity, and update
              operational status.
            </p>
          </div>

          <Link
            to="/evacuation-center=form"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer shrink-0"
          >
            <Plus size={16} />
            <span>Add Evacuation Center</span>
          </Link>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search size={16} />
              </span>
              <input
                type="text"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by center name, address, barangay, or contact person..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-800 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                <Filter size={14} /> Barangay:
              </span>
              <select
                value={barangayFilter}
                onChange={(e) => setBarangayFilter(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all cursor-pointer font-medium capitalize"
              >
                <option value="">All Barangays</option>
                {Array.from(
                  new Set(
                    evacuationCenterData
                      .map((item) => item.barngay)
                      .filter(Boolean),
                  ),
                ).map((barangay) => (
                  <option key={barangay} value={barangay}>
                    {barangay}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mr-2">
              Status Filter:
            </span>
            {["All", "Available", "Almost Full", "Full"].map((statusOption) => {
              const isActive = currentTab === statusOption;
              return (
                <button
                  key={statusOption}
                  type="button"
                  onClick={() => setCurrentTab(statusOption)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xs font-bold"
                      : "bg-slate-100 hover:bg-slate-200/80 text-slate-600"
                  }`}
                >
                  {statusOption}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-6">Center Name & Location</th>
                  <th className="py-4 px-4">Type</th>
                  <th className="py-4 px-4">Max Capacity</th>
                  <th className="py-4 px-6">Occupancy & Gauge</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filterEvacuationCenterData &&
                filterEvacuationCenterData.length > 0 ? (
                  filterEvacuationCenterData.map((list, index) => {
                    const current = Number(list.current_occupancy) || 0;
                    const max = Number(list.maxinum_capacity) || 0;
                    const percentage =
                      max > 0
                        ? Math.min(Math.round((current / max) * 100), 100)
                        : 0;

                    const statusLower = (
                      list.operation_status || ""
                    ).toLowerCase();
                    const statusStyle = statusLower.includes("available")
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                      : statusLower.includes("almost")
                        ? "bg-amber-50 text-amber-700 border-amber-200/70"
                        : statusLower.includes("full")
                          ? "bg-rose-50 text-rose-700 border-rose-200/70"
                          : "bg-slate-100 text-slate-600 border-slate-200/80";

                    const barColor =
                      percentage >= 90
                        ? "bg-rose-500"
                        : percentage >= 75
                          ? "bg-amber-500"
                          : "bg-blue-600";

                    return (
                      <tr
                        key={index}
                        className="hover:bg-slate-50/70 transition-colors group"
                      >
                        <td className="py-4 px-6 space-y-1">
                          <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors capitalize">
                            {list.evacution_ceneter_name}
                          </div>
                          <div className="text-slate-500 text-[11px] flex items-center gap-1 capitalize font-medium">
                            <MapPin
                              size={12}
                              className="text-slate-400 shrink-0"
                            />
                            <span>{list.barngay}</span>
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-[11px] border border-slate-200/60 capitalize">
                            {list.center_type}
                          </span>
                        </td>

                        <td className="py-4 px-4 font-mono font-bold text-slate-800">
                          {max.toLocaleString()}
                        </td>

                        <td className="py-4 px-6 space-y-1.5 min-w-42.5">
                          <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                            <span className="text-slate-800">
                              {current.toLocaleString()}
                            </span>
                            <span className="text-slate-400">
                              {percentage}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[10px] font-extrabold border tracking-wide ${statusStyle}`}
                          >
                            {list.operation_status}
                          </span>
                        </td>

                        <td className="py-4 px-6 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleViewAll(list.id)}
                              title="View Details"
                              className="p-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleViewEdit(list.id)}
                              title="Edit Center"
                              className="p-2 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-600 hover:text-amber-600 transition-colors cursor-pointer"
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleViewWaringDelte(list.id)}
                              title="Delete Center"
                              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-12 text-center text-slate-400 font-medium"
                    >
                      No evacuation centers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 sm:p-6 bg-slate-50/40 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 font-medium">
            <span>
              Showing{" "}
              <strong className="text-slate-800">
                {filterEvacuationCenterData.length}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800">
                {evacuationCenterData.length}
              </strong>{" "}
              total evacuation centers
            </span>
            <span className="text-[11px] text-slate-400 italic">
              Tip: Click directly on occupancy numbers to edit quickly
            </span>
          </div>
        </div>
      </div>
      {viewAllEvacuation && (
        <EvacuationCenterViewAll
          onClose={() => setViewAllEvacuation(false)}
          evacuationCenterId={selectEvacuationCenterId}
        />
      )}

      {viewEditForm && (
        <EvacuationCenterEdit
          onClose={() => setViewEditForm(false)}
          evacuationCenterId={selectEvacuationCenterId}
        />
      )}

      {viewWaringDelete && (
        <EvacuationCenterWarningDelete
          isLoading={isLoading}
          submitDelete={() => handleDelete(selectEvacuationCenterId)}
          onClose={() => setViewWaringDelete(false)}
        />
      )}
    </>
  );
};

export default EvacuationCenterTable;
