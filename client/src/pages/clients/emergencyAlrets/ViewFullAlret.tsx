import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Share2,
  AlertCircle,
  Clock,
  ShieldAlert,
  MapPin,
  Building2,
  Navigation,
  ExternalLink,
  Phone,
  AlertTriangle,
  Maximize2,
  Plus,
  Minus,
  Crosshair,
} from "lucide-react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";
import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";

const createRoutePin = (label: string, bgColor: string) =>
  L.divIcon({
    className: "custom-route-pin",
    html: `<div style="background:${bgColor};color:#fff;width:26px;height:26px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);">${label}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });

const MapZoomAndCenterControls = ({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) => {
  const map = useMap();

  return (
    <div className="absolute bottom-4 right-3.5 z-400 flex flex-col gap-1.5">
      <button
        type="button"
        onClick={() => map.flyTo(center, zoom)}
        title="Recenter Map"
        className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-xs cursor-pointer"
      >
        <Crosshair size={15} />
      </button>

      <div className="flex flex-col rounded-lg bg-white border border-slate-200 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => map.zoomIn()}
          title="Zoom In"
          className="p-2 text-slate-600 hover:bg-slate-50 border-b border-slate-100 cursor-pointer"
        >
          <Plus size={15} />
        </button>
        <button
          type="button"
          onClick={() => map.zoomOut()}
          title="Zoom Out"
          className="p-2 text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <Minus size={15} />
        </button>
      </div>
    </div>
  );
};

const ViewFullAlret = () => {
  const { id } = useParams<{ id: string }>();
  const { getEmergencyAlret } = useEmergencyAlret();
  const { getEvacuationCenterDataUser } = useEvacuationCenter();
  const [emergencyAlretData, setEmergencyAlretData] =
    useState<EmergencyAlretApiResponse | null>(null);
  const [evacuationCenterData, setEvacuationCenterData] = useState<
    EvacuationCenterApiResponse[]
  >([]);

  void getEmergencyAlret;
  void emergencyAlretData;
  void setEmergencyAlretData;

  const [selectedCenter, setSelectedCenter] =
    useState<EvacuationCenterApiResponse | null>(null);
  const mapSectionRef = useRef<HTMLElement | null>(null);

  const center = selectedCenter ?? evacuationCenterData[0];

  const startPoint: [number, number] = [14.4145, 120.8555];
  const destinationPoint: [number, number] =
    center?.latitude && center?.longitude
      ? [Number(center.latitude), Number(center.longitude)]
      : [14.4192, 120.8615];

  const routeCoordinates: [number, number][] = [
    startPoint,
    [
      (startPoint[0] + destinationPoint[0]) / 2,
      (startPoint[1] + destinationPoint[1]) / 2,
    ],
    destinationPoint,
  ];

  const latDiff = destinationPoint[0] - startPoint[0];
  const lngDiff = destinationPoint[1] - startPoint[1];
  const distanceKm = Math.hypot(latDiff * 111.32, lngDiff * 107.5);
  const distanceText =
    distanceKm < 1
      ? `${Math.round(distanceKm * 1000)} m`
      : `${distanceKm.toFixed(2)} km`;

  useEffect(() => {
    const fetchEmergecnyAlretData = async () => {
      try {
        const response = await getEmergencyAlret();
        if (Array.isArray(response)) {
          const found = response.find((list: any) => list.id === id);
          setEmergencyAlretData(found || null);
        } else if (response) {
          setEmergencyAlretData(response);
        } else {
          setEmergencyAlretData(response);
        }
      } catch (error) {
        console.error("Error fetching emergency alret:", error);
        throw error;
      }
    };
    if (id) {
      fetchEmergecnyAlretData();
    }
  }, [id, setEmergencyAlretData]);

  useEffect(() => {
    const fetchEvacuationCenterData = async () => {
      try {
        const respond = await getEvacuationCenterDataUser();

        setEvacuationCenterData(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEvacuationCenterData();
  }, []);

  const handleDirectionsClick = (centerItem: EvacuationCenterApiResponse) => {
    setSelectedCenter(centerItem);
    mapSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/alrets-and-advisories"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back to Emergency Alerts</span>
        </Link>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          <Share2 size={14} />
          <span>Share Alert</span>
        </button>
      </div>
      {emergencyAlretData && (
        <>
          <section
            className={`rounded-3xl text-white p-6 sm:p-8 shadow-md space-y-5 transition-colors ${
              emergencyAlretData?.severity_level
                ?.toLowerCase()
                .includes("critical")
                ? "bg-[#b90000]"
                : emergencyAlretData?.severity_level
                      ?.toLowerCase()
                      .includes("high")
                  ? "bg-amber-700"
                  : "bg-blue-700"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[11px] font-extrabold uppercase tracking-wider shadow-2xs ${
                  emergencyAlretData?.severity_level
                    ?.toLowerCase()
                    .includes("critical")
                    ? "text-[#b90000]"
                    : emergencyAlretData?.severity_level
                          ?.toLowerCase()
                          .includes("high")
                      ? "text-amber-800"
                      : "text-blue-800"
                }`}
              >
                <AlertCircle size={13} />
                <span>{emergencyAlretData?.severity_level}</span>
              </span>

              <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-black/25 border border-white/15 text-white text-[11px] font-bold uppercase tracking-wider">
                {emergencyAlretData?.status}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white capitalize">
              {emergencyAlretData?.emergency_alret_title}
            </h1>

            <div
              className={`pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium ${
                emergencyAlretData?.severity_level
                  ?.toLowerCase()
                  .includes("critical")
                  ? "text-red-100"
                  : emergencyAlretData?.severity_level
                        ?.toLowerCase()
                        .includes("high")
                    ? "text-amber-100"
                    : "text-blue-100"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} />
                <span>
                  Issues:{" "}
                  {new Date(emergencyAlretData?.created_at).toLocaleTimeString(
                    "en-US",
                    {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    },
                  )}
                </span>
              </span>

              <span>
                Last Offical Update:{" "}
                {new Date(emergencyAlretData?.update_at).toLocaleTimeString(
                  "en-US",
                  {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  },
                )}
              </span>
            </div>
          </section>
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Official Emergency Advisory Message
            </p>
            <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed capitalize">
              {emergencyAlretData?.emergency_description}
            </p>
          </div>
        </>
      )}

      <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <ShieldAlert size={18} className="text-red-600 shrink-0" />
            <span>What You Should Do (Mandatory Protocols)</span>
          </h2>
          <p className="text-xs text-slate-500">
            Follow the designated sequence of actions to safeguard yourself and
            family members.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-start sm:items-center gap-3.5 p-3.5 sm:p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-slate-300/80 transition-colors">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-600 text-white text-xs font-extrabold shrink-0">
              1
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
              Remain indoors and disconnect basement electrical appliances.
            </p>
          </div>
          <div className="flex items-start sm:items-center gap-3.5 p-3.5 sm:p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-slate-300/80 transition-colors">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-600 text-white text-xs font-extrabold shrink-0">
              2
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
              Follow designated evacuation routes toward Central
            </p>
          </div>
          <div className="flex items-start sm:items-center gap-3.5 p-3.5 sm:p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-slate-300/80 transition-colors">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-600 text-white text-xs font-extrabold shrink-0">
              3
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
              Keep mobile devices charged and monitor CivicPulse official
              updates.
            </p>
          </div>
        </div>
      </section>

      {emergencyAlretData && (
        <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-3.5">
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
            <MapPin size={17} className="text-blue-600 shrink-0" />
            <span>Affected Municipal Zones & Corridors</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
              <span className="text-xs font-semibold text-slate-700 truncate capitalize">
                {emergencyAlretData?.affected_areas}
              </span>
            </div>
          </div>
        </section>
      )}

      <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
          <div className="space-y-0.5">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Building2 size={17} className="text-blue-600 shrink-0" />
              <span>Designated Evacuation Centers</span>
            </h2>
            <p className="text-xs text-slate-500">
              Staffed civic facilities equipped with dry cots, medical units,
              and emergency supplies.
            </p>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold w-fit shrink-0">
            {evacuationCenterData.length} Centers Operational
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {evacuationCenterData.map((list, index) => (
            <article
              key={index}
              className="rounded-2xl border border-slate-200/90 bg-white p-4 space-y-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2 py-0.5 rounded border text-[10px] font-extrabold uppercase tracking-wider shrink-0 ${
                    list.operation_status?.trim().toLowerCase() === "available"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : list.operation_status?.trim().toLowerCase() ===
                          "almost full"
                        ? "bg-amber-50 border-amber-200 text-amber-700"
                        : list.operation_status?.trim().toLowerCase() === "full"
                          ? "bg-red-50 border-red-200 text-red-700"
                          : "bg-slate-100 border-slate-200 text-slate-600"
                  }`}
                >
                  {list.operation_status || "Close"}
                </span>

                <span className="text-[11px] font-semibold text-slate-500 tabular-nums shrink-0">
                  {Number(list.maxinum_capacity) > 0
                    ? `${Math.min(
                        100,
                        Math.round(
                          (Number(list.current_occupancy || 0) /
                            Number(list.maxinum_capacity)) *
                            100,
                        ),
                      )}% Full`
                    : "—"}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 capitalize">
                  {list.evacution_ceneter_name}
                </h3>
                <p className="flex items-center gap-1 text-[11px] text-slate-500">
                  <MapPin size={12} className="shrink-0 text-slate-400" />
                  <span className="truncate capitalize">
                    {list.complete_address}
                  </span>
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 tabular-nums">
                  <span>
                    Capacity:{" "}
                    {Number(list.maxinum_capacity || 0).toLocaleString()}
                  </span>
                  <span>
                    Occupants:{" "}
                    {Number(list.current_occupancy || 0).toLocaleString()}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{
                      width: `${
                        Number(list.maxinum_capacity) > 0
                          ? Math.min(
                              100,
                              Math.round(
                                (Number(list.current_occupancy || 0) /
                                  Number(list.maxinum_capacity)) *
                                  100,
                              ),
                            )
                          : 0
                      }%`,
                    }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      Number(list.maxinum_capacity) > 0 &&
                      Number(list.current_occupancy || 0) /
                        Number(list.maxinum_capacity) >=
                        0.9
                        ? "bg-red-500"
                        : Number(list.maxinum_capacity) > 0 &&
                            Number(list.current_occupancy || 0) /
                              Number(list.maxinum_capacity) >=
                              0.7
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                    }`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                  Food and Water
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                  Shleter
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                  Dry Cots
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                  Backup Generators
                </span>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500">
                  {list.emergency_contact_number}
                </span>

                <button
                  type="button"
                  onClick={() => handleDirectionsClick(list)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                >
                  <Navigation size={12} />
                  <span>Directions & Route</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="space-y-0.5">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Navigation size={17} className="text-blue-600 shrink-0" />
              <span>Interactive Route Directions & Hazard Map</span>
            </h2>
            <p className="text-xs text-slate-500">
              Select any shelter above or use the map below to view turn-by-turn
              flood evacuation directions.
            </p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer w-fit shrink-0"
          >
            <span>Full Screen Navigator</span>
            <ExternalLink size={13} />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200/90 overflow-hidden bg-slate-50/40">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 relative min-h-95 sm:min-h-105 bg-slate-200/60 border-b lg:border-b-0 lg:border-r border-slate-200/80 z-0">
              <MapContainer
                key={`${destinationPoint[0]}-${destinationPoint[1]}`}
                center={destinationPoint}
                zoom={15}
                zoomControl={false}
                className="w-full h-full min-h-95 sm:min-h-105 z-0"
              >
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Polyline
                  positions={routeCoordinates}
                  pathOptions={{ color: "#2563eb", weight: 5, opacity: 0.9 }}
                />

                <Marker
                  position={startPoint}
                  icon={createRoutePin("A", "#2563eb")}
                >
                  <Popup>Starting Point</Popup>
                </Marker>

                <Marker
                  position={destinationPoint}
                  icon={createRoutePin("B", "#dc2626")}
                >
                  <Popup>
                    <strong className="capitalize">
                      {center?.evacution_ceneter_name || "Evacuation Center"}
                    </strong>
                    <br />
                    Distance: {distanceText}
                  </Popup>
                </Marker>

                <MapZoomAndCenterControls center={destinationPoint} zoom={15} />
              </MapContainer>

              <div className="absolute top-3.5 left-3.5 z-400 w-60 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200/90 p-3.5 shadow-md space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                    Safe Zone Route
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                      center?.operation_status?.trim().toLowerCase() ===
                      "available"
                        ? "bg-emerald-50 text-emerald-700"
                        : center?.operation_status?.trim().toLowerCase() ===
                            "almost full"
                          ? "bg-amber-50 text-amber-700"
                          : center?.operation_status?.trim().toLowerCase() ===
                              "full"
                            ? "bg-red-50 text-red-700"
                            : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {center?.operation_status || "Close"}
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-blue-600">
                    {distanceText}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    ~{Math.max(1, Math.round((distanceKm / 25) * 60))} min
                  </span>
                </div>

                <p className="text-[11px] font-semibold text-slate-700 truncate capitalize">
                  {center?.evacution_ceneter_name}
                </p>
                <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&origin=${startPoint[0]},${startPoint[1]}&destination=${destinationPoint[0]},${destinationPoint[1]}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:underline cursor-pointer"
                  >
                    <span>Map App</span>
                    <ExternalLink size={11} />
                  </a>
                  <button
                    type="button"
                    className="text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    View Steps
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="absolute top-3.5 right-3.5 z-400 p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-xs cursor-pointer"
              >
                <Maximize2 size={15} />
              </button>
            </div>

            <div className="lg:col-span-4 bg-white p-4 space-y-3.5 flex flex-col justify-between">
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {evacuationCenterData.map((list, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200/90 p-3.5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Target Destination
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-extrabold uppercase ${
                          list.operation_status?.trim().toLowerCase() ===
                          "available"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : list.operation_status?.trim().toLowerCase() ===
                                "almost full"
                              ? "bg-amber-50 border-amber-200 text-amber-700"
                              : list.operation_status?.trim().toLowerCase() ===
                                  "full"
                                ? "bg-red-50 border-red-200 text-red-700"
                                : "bg-slate-100 border-slate-200 text-slate-600"
                        }`}
                      >
                        {list.operation_status || "Close"}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm font-extrabold text-slate-900 capitalize">
                        {list.evacution_ceneter_name}
                      </h3>
                      <p className="flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin size={12} className="shrink-0 text-slate-400" />
                        <span className="capitalize">
                          {list.complete_address}
                        </span>
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[11px] font-medium text-slate-500">
                        Ocuupancy: {list.current_occupancy}
                      </p>
                      <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full w-1/4" />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200/70 text-slate-600 text-[10px] font-medium">
                        Food and Water
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200/70 text-slate-600 text-[10px] font-medium">
                        Paramedic Clinic
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200/70 text-slate-600 text-[10px] font-medium">
                        Backup Generators
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200/70 text-slate-600 text-[10px] font-medium">
                        Dry Cots
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {list.emergency_contact_number}
                      </span>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        <Phone size={12} />
                        <span>Call Center</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3.5 space-y-1.5">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                  <AlertTriangle
                    size={14}
                    className="text-amber-600 shrink-0"
                  />
                  <span>Evacuation Route Safety Advisory:</span>
                </p>
                <p className="text-[11px] text-amber-800/90 leading-relaxed">
                  Use elevated main thoroughfares. Do not walk or drive through
                  standing floodwater over 15cm. Carry flashlights and your
                  designated 72-hour emergency Go-Bag.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="space-y-0.5">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <Phone size={18} className="text-red-600 shrink-0" />
            <span>Emergency Incident Contacts</span>
          </h2>
          <p className="text-xs text-slate-500">
            Click any agency button below to initiate immediate phone dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm font-extrabold text-slate-900 truncate">
                MDRRMO Rescue & Operations
              </p>
              <p className="text-xs sm:text-sm font-mono font-bold text-red-600">
                (046) 432-0526
              </p>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer shrink-0 w-fit"
            >
              <Phone size={14} />
              <span>Call Dispatch</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ViewFullAlret;
