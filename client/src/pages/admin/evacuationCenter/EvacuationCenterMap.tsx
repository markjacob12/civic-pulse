import { useEffect, useMemo, useState } from "react";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import { Search, MapPin } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const EvacuationCenterMap = () => {
  const { getEvacuationCenterDataAdmin } = useEvacuationCenter();
  const [mapCenter] = useState<[number, number]>([14.4158, 120.8552]);
  const [evacuationCenterData, setEvacuationCenterData] = useState<
    EvacuationCenterApiResponse[]
  >([]);

  const [currentTab, setCurrentTab] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEvacuationCenterData = async () => {
      try {
        const responde = await getEvacuationCenterDataAdmin();
        setEvacuationCenterData(responde);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEvacuationCenterData();
  }, []);

  const [selectedLocation, setSelectedLocation] = useState<
    [number, number] | null
  >(null);

  const FilyToLocation = ({ coords }: { coords: [number, number] | null }) => {
    const map = useMap();

    useEffect(() => {
      if (coords) {
        map.flyTo(coords, 17, { duration: 1.5 });
      }
    }, [coords, map]);
    return null;
  };

  const filterEvacuationCenterData = useMemo(() => {
    let result = evacuationCenterData;

    if (search.trim()) {
      result = result.filter((list) =>
        list.evacution_ceneter_name
          .toLocaleLowerCase()
          .includes(search.toLocaleLowerCase()),
      );
    }

    if (currentTab.toLocaleLowerCase() !== "all") {
      result = result.filter((list) => {
        const status = (list.operation_status || "").toLocaleLowerCase();
        return status === currentTab.toLocaleLowerCase();
      });
    }

    return result;
  }, [evacuationCenterData, search, currentTab]);
  return (
    <div className="p-6 sm:p-8 space-y-6 bg-slate-50/50 min-h-screen">
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <MapPin className="text-blue-600" size={20} />
              Evacuation Map Operations
            </h1>
            <p className="text-xs text-slate-500">
              Geospatial command view of all emergency shelters
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={15} />
            </span>
            <input
              type="text"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search center or barangay..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-extrabold text-slate-400 uppercase tracking-wider text-[10px] mr-1">
              STATUS:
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 px-2">
            <span className="text-xs font-bold text-slate-800 tracking-wide">
              CENTERS ({evacuationCenterData ? evacuationCenterData.length : 0})
            </span>
            <span className="text-[10px] text-slate-400 italic font-medium">
              Click to focus pin
            </span>
          </div>

          <div className="space-y-3 max-h-137.5 overflow-y-auto pr-1">
            {filterEvacuationCenterData &&
            filterEvacuationCenterData.length > 0 ? (
              filterEvacuationCenterData.map((list, index) => {
                const current = Number(list.current_occupancy) || 0;
                const max = Number(list.maxinum_capacity) || 0;
                const percentage =
                  max > 0
                    ? Math.min(Math.round((current / max) * 100), 100)
                    : 0;

                const isSelected =
                  selectedLocation &&
                  Number(selectedLocation[0]) === Number(list.latitude) &&
                  Number(selectedLocation[1]) === Number(list.longitude);

                const statusLower = (list.operation_status || "").toLowerCase();
                const statusStyle = statusLower.includes("available")
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                  : statusLower.includes("almost")
                    ? "bg-amber-50 text-amber-700 border-amber-200/70"
                    : statusLower.includes("full") ||
                        statusLower.includes("closed")
                      ? "bg-rose-50 text-rose-700 border-rose-200/70"
                      : "bg-slate-100 text-slate-600 border-slate-200/80";

                return (
                  <div
                    key={index}
                    onClick={() => {
                      if (list.latitude && list.longitude) {
                        setSelectedLocation([
                          Number(list.latitude),
                          Number(list.longitude),
                        ]);
                      }
                    }}
                    className={`group p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                      isSelected
                        ? "border-blue-500 bg-blue-50/40 shadow-sm ring-1 ring-blue-500/20"
                        : "border-slate-200/80 bg-white hover:border-blue-400/60 hover:bg-slate-50/60"
                    }`}
                  >
                    <div className="space-y-1">
                      <h3
                        className={`text-xs font-extrabold capitalize transition-colors ${
                          isSelected
                            ? "text-blue-700"
                            : "text-slate-800 group-hover:text-blue-600"
                        }`}
                      >
                        {list.evacution_ceneter_name}
                      </h3>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 capitalize font-medium">
                        <MapPin
                          size={12}
                          className={
                            isSelected
                              ? "text-blue-600 shrink-0"
                              : "text-slate-400 shrink-0"
                          }
                        />
                        <span className="truncate">{list.barngay}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-slate-200/60 text-[11px]">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold border text-[10px] tracking-wide ${statusStyle}`}
                      >
                        {list.operation_status}
                      </span>
                      <span className="font-mono font-bold text-slate-700">
                        {current.toLocaleString()} / {max.toLocaleString()} (
                        {percentage}%)
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-8 text-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50">
                <p className="text-xs text-slate-400 font-medium">
                  No centers found.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden p-2">
          <div className="w-full h-150 rounded-2xl overflow-hidden relative z-0">
            <MapContainer
              center={mapCenter}
              zoom={15}
              style={{ height: "100%", width: "100%" }}
              zoomControl={true}
              className="z-0"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />

              <FilyToLocation coords={selectedLocation} />

              {evacuationCenterData &&
                evacuationCenterData
                  .filter((list) => list.latitude && list.longitude)
                  .map((list, index) => {
                    const current = Number(list.current_occupancy) || 0;
                    const max = Number(list.maxinum_capacity) || 1;
                    const percentage = Math.min(
                      Math.round((current / max) * 100),
                      100,
                    );

                    return (
                      <Marker
                        key={index}
                        position={[
                          Number(list.latitude),
                          Number(list.longitude),
                        ]}
                      >
                        <Popup
                          minWidth={260}
                          maxWidth={290}
                          className="custom-leaflet-popup"
                        >
                          <div className="p-1.5 space-y-2.5 text-xs font-sans">
                            <h4 className="font-extrabold text-slate-900 text-sm leading-snug pr-4 capitalize">
                              {list.evacution_ceneter_name}
                            </h4>

                            <div className="space-y-1">
                              <p className="text-slate-600 text-[11px] font-medium flex items-center gap-1.5 capitalize">
                                <MapPin
                                  size={13}
                                  className="text-rose-500 shrink-0"
                                />
                                <span>{list.barngay}</span>
                              </p>
                              <p className="text-[11px] text-slate-500 leading-relaxed capitalize">
                                {list.complete_address || "Rosario, Cavite"}
                              </p>
                            </div>

                            <div className="pt-2 border-t border-slate-100 space-y-1.5">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="text-slate-600 font-medium">
                                  Occupancy
                                </span>
                                <span className="font-mono font-bold text-slate-800">
                                  {current} / {max} ({percentage}%)
                                </span>
                              </div>

                              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-300 ${
                                    percentage >= 90
                                      ? "bg-rose-500"
                                      : percentage >= 75
                                        ? "bg-amber-500"
                                        : "bg-emerald-500"
                                  }`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>

                            <div className="pt-1 space-y-1.5 text-[11px]">
                              <div className="flex items-center justify-between font-semibold">
                                <span className="text-slate-500">Status:</span>
                                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200/60 text-[10px]">
                                  {list.operation_status}
                                </span>
                              </div>

                              <div className="text-slate-600 font-medium flex items-center gap-1.5">
                                <span>📞</span>
                                <span>
                                  Contact:{" "}
                                  <strong className="font-bold text-slate-800">
                                    {list.emergency_contact_number || "N/A"}
                                  </strong>
                                </span>
                              </div>
                            </div>

                            <div className="pt-1">
                              <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${list.latitude},${list.longitude}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white! rounded-xl text-xs font-bold transition-colors shadow-xs"
                              >
                                <MapPin size={14} /> Get Directions
                              </a>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    );
                  })}
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvacuationCenterMap;
