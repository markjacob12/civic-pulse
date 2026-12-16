import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import {
  X,
  SquarePen,
  Building2,
  MapPin,
  Users,
  User,
  Phone,
  Navigation,
  Save,
  Crosshair,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { EvacuationCenterType } from "../../../types/evacuationCenter.type";
import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";

interface EvacuationCenterEditProps {
  onClose: () => void;
  evacuationCenterId: string | null;
}

interface LocationPickerProps {
  onSelect: (lat: string, lng: string) => void;
}

const LocationPicker = ({ onSelect }: LocationPickerProps) => {
  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat.toFixed(6), e.latlng.lng.toFixed(6));
    },
  });
  return null;
};

const EvacuationCenterEdit = ({
  onClose,
  evacuationCenterId,
}: EvacuationCenterEditProps) => {
  const { updateEvacuationCenter, getEvacuationCenterDataAdmin } =
    useEvacuationCenter();
  const [loading, setLoading] = useState(false);
  const [successfullyMessage, setSuccessfullyMessage] = useState(false);
  const [unsuccessfulMessage, setUnsuccessfulMessage] = useState(false);
  const [evacuationCenterData, setEvacuationCenterData] =
    useState<EvacuationCenterType>({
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

  useEffect(() => {
    if (!evacuationCenterId) return;

    const fetchEvacuationCenterData = async () => {
      try {
        const respond = await getEvacuationCenterDataAdmin();
        const list = Array.isArray(respond) ? respond : [];

        const found = list.find(
          (item: EvacuationCenterApiResponse) =>
            (item.id ?? item.id) === evacuationCenterId,
        );

        if (found) {
          setEvacuationCenterData({
            evacuationCenterName: found.evacution_ceneter_name,
            barngay: found.barngay,
            centerType: found.center_type,
            completeAddress: found.complete_address,
            latitude: found.latitude != null ? String(found.latitude) : "",
            longitude: found.longitude != null ? String(found.longitude) : "",
            maxinumCapacity:
              found.maxinum_capacity != null
                ? String(found.maxinum_capacity)
                : "",
            currentOccupancy:
              found.current_occupancy != null
                ? String(found.current_occupancy)
                : "",
            operationStatus: found.operation_status,
            contactPerson: found.contact_person,
            emergencyContactNumber: found.emergency_contact_number,
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchEvacuationCenterData();
  }, [evacuationCenterId]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setEvacuationCenterData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evacuationCenterId) return;
    if (
      !evacuationCenterData.operationStatus &&
      !evacuationCenterData.currentOccupancy
    ) {
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
      return;
    }

    setLoading(true);
    try {
      const response = await updateEvacuationCenter(
        evacuationCenterId,
        evacuationCenterData,
      );
      setTimeout(() => {
        setSuccessfullyMessage(true);
      }, 4000);
      setEvacuationCenterData({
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
      onClose();
      return response;
    } catch (error) {
      console.error("Update failed:", error);
      setUnsuccessfulMessage(true);
      throw error;
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-400/30 text-blue-300 flex items-center justify-center shrink-0">
              <SquarePen size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-semibold text-white truncate">
                Edit Evacuation Center
              </h2>
              <p className="text-xs text-slate-300 font-normal truncate">
                Update shelter details, capacity limits, operational status, and
                coordinates.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {successfullyMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center gap-3 text-emerald-800 shadow-2xs">
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xs font-semibold text-emerald-900">
                Update Successful
              </h1>
              <p className="text-[11px] font-medium text-emerald-700 truncate">
                {successfullyMessage}
              </p>
            </div>
          </div>
        )}

        {unsuccessfulMessage && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center gap-3 text-rose-800 shadow-2xs">
            <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
              <AlertCircle size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xs font-semibold text-rose-900">
                Unable to Save Changes
              </h1>
              <p className="text-[11px] font-medium text-rose-700 truncate">
                {unsuccessfulMessage}
              </p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleUpdate}
          className="flex flex-col flex-1 overflow-hidden"
        >
          <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1 text-xs">
            <div className="space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Building2 size={13} />
                <span>Facility Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block font-medium text-slate-700 capitalize">
                    Evacuation Center Name
                  </label>
                  <input
                    type="text"
                    onChange={handleChange}
                    value={evacuationCenterData.evacuationCenterName}
                    name="evacuationCenterName"
                    placeholder="e.g., DPJ Rosario Elementary School"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Barangay
                  </label>
                  <input
                    type="text"
                    name="barngay"
                    onChange={handleChange}
                    value={evacuationCenterData.barngay}
                    placeholder="e.g., Barangay Wawa"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Center Type
                  </label>
                  <select
                    name="centerType"
                    onChange={handleChange}
                    value={evacuationCenterData.centerType}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all cursor-pointer"
                  >
                    <option value="">Select facility type</option>
                    <option value="School">School</option>
                    <option value="Covered Court">Covered Court</option>
                    <option value="Barangay Hall">Barangay Hall</option>
                    <option value="Multi-Purpose Hall">
                      Multi-Purpose Hall
                    </option>
                    <option value="Gymnasium">Gymnasium</option>
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Complete Address / Landmark
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <MapPin size={14} />
                    </span>
                    <input
                      type="text"
                      name="completeAddress"
                      onChange={handleChange}
                      value={evacuationCenterData.completeAddress}
                      placeholder="Street, Purok, or specific landmark"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Users size={13} />
                <span>Capacity & Status</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Operational Status
                  </label>
                  <select
                    name="operationStatus"
                    onChange={handleChange}
                    value={evacuationCenterData.operationStatus}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all cursor-pointer"
                  >
                    <option value="">Select Status</option>
                    <option value="Available">Available</option>
                    <option value="Almost Full">Almost Full</option>
                    <option value="Full">Full</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Current Occupancy
                  </label>
                  <input
                    type="number"
                    name="currentOccupancy"
                    onChange={handleChange}
                    value={evacuationCenterData.currentOccupancy}
                    min={0}
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 font-mono text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Max Capacity
                  </label>
                  <input
                    type="number"
                    name="maxinumCapacity"
                    onChange={handleChange}
                    value={evacuationCenterData.maxinumCapacity}
                    min={1}
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 font-mono text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Navigation size={13} />
                  <span>Coordinator & Map Location</span>
                </h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  <Crosshair size={12} />
                  <span>Use Current Location</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Contact Officer / Coordinator
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User size={14} />
                    </span>
                    <input
                      type="text"
                      onChange={handleChange}
                      value={evacuationCenterData.contactPerson}
                      name="contactPerson"
                      placeholder="Full name of officer"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Direct Telephone / Hotline
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone size={14} />
                    </span>
                    <input
                      type="text"
                      name="emergencyContactNumber"
                      onChange={handleChange}
                      value={evacuationCenterData.emergencyContactNumber}
                      placeholder="+63 900 000 0000"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 font-mono text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Latitude
                  </label>
                  <input
                    type="text"
                    readOnly
                    onChange={handleChange}
                    value={evacuationCenterData.latitude}
                    name="latitude"
                    placeholder="e.g., 14.414290"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 font-mono text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-medium text-slate-700">
                    Longitude
                  </label>
                  <input
                    type="text"
                    name="longitude"
                    onChange={handleChange}
                    value={evacuationCenterData.longitude}
                    placeholder="e.g., 120.847766"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 font-mono text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block font-medium text-slate-700">
                      Pin Shelter Location on Map
                    </label>
                    <span className="text-[11px] text-slate-400">
                      Click on the map to update coordinates
                    </span>
                  </div>
                  <div className="w-full h-56 rounded-xl border border-slate-200/80 bg-slate-100 overflow-hidden relative z-0">
                    <MapContainer
                      key={evacuationCenterId}
                      center={[
                        Number(evacuationCenterData.latitude) || 14.41429,
                        Number(evacuationCenterData.longitude) || 120.847766,
                      ]}
                      zoom={16}
                      style={{ height: "100%", width: "100%" }}
                      className="z-0"
                    >
                      <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      />
                      <LocationPicker
                        onSelect={(lat, lng) =>
                          setEvacuationCenterData((prev) => ({
                            ...prev,
                            latitude: lat,
                            longitude: lng,
                          }))
                        }
                      />
                      {evacuationCenterData.latitude &&
                        evacuationCenterData.longitude && (
                          <Marker
                            position={[
                              Number(evacuationCenterData.latitude),
                              Number(evacuationCenterData.longitude),
                            ]}
                          />
                        )}
                    </MapContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-slate-50/60 border-t border-slate-200/80 flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-xs font-semibold text-white shadow-2xs transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={14} />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EvacuationCenterEdit;
