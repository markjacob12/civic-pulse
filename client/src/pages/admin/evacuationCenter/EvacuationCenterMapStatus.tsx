import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { Link } from "react-router-dom";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const EvacuationCenterMapStatus = () => {
  const { getEvacuationCenterDataAdmin } = useEvacuationCenter();
  const [mapCenter] = useState<[number, number]>([14.4158, 120.8552]);
  const [evacuationCenterData, setEvacuationCenterData] = useState<
    EvacuationCenterApiResponse[]
  >([]);

  useEffect(() => {
    const fetchEvacuationCenterData = async () => {
      try {
        const respond = await getEvacuationCenterDataAdmin();
        setEvacuationCenterData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEvacuationCenterData();
  }, []);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight">
            Evacuation Center Locations & Status Map Preview[cite: 3]
          </h2>
        </div>

        <Link
          to="/evacuation-center-map"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
        >
          <span>Expand Map</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="w-full h-85 relative z-0 bg-slate-100">
        <MapContainer
          center={mapCenter}
          zoom={14}
          style={{ height: "100%", width: "100%" }}
          className="z-0"
        >
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />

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
                    position={[Number(list.latitude), Number(list.longitude)]}
                  >
                    <Popup minWidth={260} maxWidth={290}>
                      <div className="p-1 space-y-2.5 text-xs font-sans">
                        <h4 className="font-extrabold text-slate-900 text-sm leading-snug pr-4 capitalize">
                          {list.evacution_ceneter_name}
                        </h4>

                        <div className="space-y-1">
                          <p className="text-[11px] text-slate-600 font-medium flex items-center gap-1.5 capitalize">
                            <span>📍</span> {list.barngay}
                          </p>
                          <p className="text-[11px] text-slate-500 leading-relaxed capitalize">
                            {list.complete_address}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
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

                        <div className="pt-1 space-y-1 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Status:</span>
                            <span className="font-bold text-slate-800 capitalize">
                              {list.operation_status}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 text-slate-600">
                            <span>📞</span>
                            <span>
                              Contact:{" "}
                              <strong className="font-semibold text-slate-800">
                                {list.contact_person || "N/A"}
                              </strong>
                            </span>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
        </MapContainer>
      </div>
    </div>
  );
};

export default EvacuationCenterMapStatus;
