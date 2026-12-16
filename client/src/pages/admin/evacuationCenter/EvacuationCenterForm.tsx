import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import type { EvacuationCenterType } from "../../../types/evacuationCenter.type";
import {
  Building2,
  ArrowLeft,
  Check,
  Search,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function LocationPicker({
  position,
  setPosition,
  centerName,
}: {
  position: [number, number];
  setPosition: (pos: [number, number]) => void;
  centerName: string;
}) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>
        <div className="text-xs">
          <span className="font-bold block text-blue-600">
            {centerName || "Selected Evacuation Center Location"}
          </span>
          <span className="text-slate-500 text-[10px]">
            Lat: {position[0].toFixed(4)}, Lng: {position[1].toFixed(4)}
          </span>
        </div>
      </Popup>
    </Marker>
  );
}

const EvacuationCenterForm = () => {
  const { createEvacuationCenter } = useEvacuationCenter();
  const [position, setPosition] = useState<[number, number]>([
    14.4158, 120.8552,
  ]);
  const [successfullyMessage, setSuccessfullyMessage] = useState(false);
  const [unsuccessfulMessage, setUnsuccessfulMessage] = useState(false);
  const [evacuationCenter, setEvacutionCenter] = useState<EvacuationCenterType>(
    {
      evacuationCenterName: "",
      barngay: "Barangay Poblacion",
      centerType: "Gymnasium",
      completeAddress: "",
      latitude: "14.4158",
      longitude: "120.8552",
      maxinumCapacity: "",
      currentOccupancy: "",
      operationStatus: "",
      contactPerson: "",
      emergencyContactNumber: "",
    },
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setEvacutionCenter((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMapPositionChange = (newPos: [number, number]) => {
    setPosition(newPos);
    setEvacutionCenter((prev) => ({
      ...prev,
      latitude: newPos[0].toString(),
      longitude: newPos[1].toString(),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !evacuationCenter.evacuationCenterName ||
      !evacuationCenter.barngay ||
      !evacuationCenter.centerType ||
      !evacuationCenter.operationStatus
    ) {
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
      return;
    }
    try {
      await createEvacuationCenter(evacuationCenter);
      setTimeout(() => {
        setSuccessfullyMessage(true);
      }, 4000);
      setEvacutionCenter({
        evacuationCenterName: "",
        barngay: "",
        centerType: "",
        completeAddress: "",
        latitude: "",
        longitude: "",
        maxinumCapacity: "",
        currentOccupancy: "",
        operationStatus: "",
        contactPerson: "",
        emergencyContactNumber: "",
      });
    } catch (error) {
      console.error(error);
      setUnsuccessfulMessage(true);
      throw error;
    }
  };
  return (
    <div className="p-6 sm:p-8 space-y-6 bg-slate-50/50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 tracking-wider uppercase">
            <span>Barangay Disaster Risk Reduction & Management Council</span>
            <span>•</span>
            <span>Rosario, Cavite</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <Building2 className="text-blue-600" size={24} />
            Add New Evacuation Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Register a new disaster shelter, configure capacity limits, and set
            geographic map coordinates.
          </p>
        </div>

        <Link
          to="/evacuation-center-dashboard"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-bold text-slate-700 transition-all cursor-pointer self-start sm:self-auto"
        >
          <ArrowLeft size={15} />
          Back to Dashboard
        </Link>
      </div>

      {successfullyMessage && (
        <div className="fixed bottom-5 right-5 z-60 w-full max-w-sm bg-white rounded-2xl border border-emerald-200/80 shadow-xl p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 size={17} />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-semibold text-slate-900">
              Evacuation Center Created
            </h4>
            <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-relaxed">
              {successfullyMessage}
            </p>
          </div>
        </div>
      )}

      {unsuccessfulMessage && (
        <div className="fixed bottom-5 right-5 z-60 w-full max-w-sm bg-white rounded-2xl border border-rose-200/80 shadow-xl p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200/70 text-rose-600 flex items-center justify-center shrink-0">
            <AlertCircle size={17} />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-semibold text-slate-900">
              Failed to Create Evacuation Center
            </h4>
            <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-relaxed">
              {unsuccessfulMessage}
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-sm font-extrabold text-slate-900">
              <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs">
                1
              </span>
              <h2>CENTER DETAILS & IDENTIFICATION</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Evacuation Center Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="evacuationCenterName"
                  value={evacuationCenter.evacuationCenterName}
                  onChange={handleChange}
                  placeholder="e.g. Rosario Municipal Gymnasium & Disaster Hub"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Barangay
                  </label>

                  <select
                    name="barngay"
                    value={evacuationCenter.barngay}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
                  >
                    <option value="">Select Barangay</option>
                    <option value="Bagbag I">Bagbag I</option>
                    <option value="Bagbag II">Bagbag II</option>
                    <option value="Kanluran">Kanluran</option>
                    <option value="Ligtong I">Ligtong I</option>
                    <option value="Ligtong II">Ligtong II</option>
                    <option value="Ligtong III">Ligtong III</option>
                    <option value="Ligtong IV">Ligtong IV</option>
                    <option value="Muzon I">Muzon I</option>
                    <option value="Muzon II">Muzon II</option>
                    <option value="Poblacion">Poblacion</option>
                    <option value="Sapa I">Sapa I</option>
                    <option value="Sapa II">Sapa II</option>
                    <option value="Sapa III">Sapa III</option>
                    <option value="Sapa IV">Sapa IV</option>
                    <option value="Silangan I">Silangan I</option>
                    <option value="Silangan II">Silangan II</option>
                    <option value="Tejeros Convention">
                      Tejeros Convention
                    </option>
                    <option value="Wawa I">Wawa I</option>
                    <option value="Wawa II">Wawa II</option>
                    <option value="Wawa III">Wawa III</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Center Type
                  </label>
                  <select
                    name="centerType"
                    onChange={handleChange}
                    value={evacuationCenter.centerType}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
                  >
                    <option value="Gymnasium">Gymnasium</option>
                    <option value="School / Covered Court">
                      School / Covered Court
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Complete Address
                </label>
                <input
                  type="text"
                  name="completeAddress"
                  onChange={handleChange}
                  value={evacuationCenter.completeAddress}
                  placeholder="e.g. General Trias Drive, Rosario, Cavite"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs">
                  2
                </span>
                <h2>GEOGRAPHIC COORDINATES & MAP PLACEMENT</h2>
              </div>
              <span className="text-[11px] text-slate-400">
                Click map to reposition marker
              </span>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Search size={15} />
                </span>
                <input
                  placeholder="Search landmark in Rosario..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="w-full h-80 rounded-2xl border border-slate-200 overflow-hidden relative z-0">
                <MapContainer
                  center={position}
                  zoom={15}
                  scrollWheelZoom={true}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <LocationPicker
                    position={position}
                    setPosition={handleMapPositionChange}
                    centerName={evacuationCenter.evacuationCenterName}
                  />
                </MapContainer>
                <div className="absolute bottom-3 left-3 z-400 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 shadow-sm pointer-events-none">
                  Pinned: {position[0].toFixed(4)}, {position[1].toFixed(4)}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Latitude
                  </label>
                  <input
                    readOnly
                    name="latitude"
                    onChange={handleChange}
                    value={evacuationCenter.latitude}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 font-mono text-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Longitude
                  </label>
                  <input
                    type="text"
                    readOnly
                    name="longitude"
                    onChange={handleChange}
                    value={evacuationCenter.longitude}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 font-mono text-slate-700"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-sm font-extrabold text-slate-900">
              <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs">
                3
              </span>
              <h2>CAPACITY & OPERATIONAL STATUS</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Maximum Capacity
                </label>
                <input
                  type="number"
                  name="maxinumCapacity"
                  onChange={handleChange}
                  value={evacuationCenter.maxinumCapacity}
                  placeholder="400"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Current Occupancy
                </label>
                <input
                  type="text"
                  name="currentOccupancy"
                  onChange={handleChange}
                  value={evacuationCenter.currentOccupancy}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Operational Status
                </label>
                <select
                  name="operationStatus"
                  onChange={handleChange}
                  value={evacuationCenter.operationStatus}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  <option value="">Select Status</option>
                  <option value="Available">Available</option>
                  <option value="Full Capacity">Full Capacity</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-sm font-extrabold text-slate-900">
              <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs">
                4
              </span>
              <h2>EMERGENCY PERSONNEL & CONTACT</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Contact Person / Head
                </label>
                <input
                  type="text"
                  name="contactPerson"
                  onChange={handleChange}
                  value={evacuationCenter.contactPerson}
                  placeholder="e.g. Kgd. Roberto Bautista"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Emergency Contact Number{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="emergencyContactNumber"
                  onChange={handleChange}
                  value={evacuationCenter.emergencyContactNumber}
                  placeholder="e.g. 09123456789 o +63 912 345 6789"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          {unsuccessfulMessage && (
            <div className="fixed bottom-5 right-5 z-60 w-full max-w-sm bg-white rounded-2xl border border-rose-200/80 shadow-xl p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200/70 text-rose-600 flex items-center justify-center shrink-0">
                <AlertCircle size={17} />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-semibold text-slate-900">
                  Failed to Create Evacuation Center
                </h4>
                <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-relaxed">
                  {unsuccessfulMessage}
                </p>
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
            <Link
              to="/evacuation-center-dashboard"
              className="px-5 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#0B0D12] hover:bg-slate-800 text-xs font-bold text-white transition-all cursor-pointer shadow-md"
            >
              <Check size={16} className="text-emerald-400" />
              Save Evacuation Center
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EvacuationCenterForm;
