import { useEffect, useState } from "react";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";
import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import {
  X,
  Users,
  CheckCircle2,
  MapPin,
  User,
  Phone,
  ExternalLink,
  Calendar,
} from "lucide-react";

interface EvacuationCenterViewAllProps {
  onClose: () => void;
  evacuationCenterId: string | null;
}

const EvacuationCenterViewAll = ({
  onClose,
  evacuationCenterId,
}: EvacuationCenterViewAllProps) => {
  const { getEvacuationCenterDataAdmin } = useEvacuationCenter();
  const [evacuationCenterData, setEvacuationCenterData] =
    useState<EvacuationCenterApiResponse | null>(null);

  useEffect(() => {
    const fetchEvacuationCenterData = async () => {
      try {
        const response = await getEvacuationCenterDataAdmin();

        const evacuationCenterList =
          response.data?.data || response.data || response;

        if (Array.isArray(evacuationCenterList)) {
          const foundReport = evacuationCenterList.find(
            (item: any) =>
              item._id === evacuationCenterId || item.id === evacuationCenterId,
          );
          setEvacuationCenterData(foundReport || null);
        } else {
          setEvacuationCenterData(evacuationCenterList);
        }
      } catch (error) {
        console.error(error);
      }
    };

    if (evacuationCenterId) {
      fetchEvacuationCenterData();
    }
  }, [evacuationCenterId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-400/30 text-blue-300 flex items-center justify-center shrink-0">
              <Users size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-semibold text-white truncate capitalize">
                {evacuationCenterData?.evacution_ceneter_name}
              </h2>
              <p className="text-xs text-slate-300 font-normal truncate capitalize">
                {evacuationCenterData?.barngay}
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

        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500">
                Facility Operational Status
              </p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                <CheckCircle2 size={14} />
                <span>{evacuationCenterData?.operation_status}</span>
              </span>
            </div>

            <div className="text-right space-y-1">
              <p className="text-xs font-medium text-slate-500">
                Available Space
              </p>
              <p className="font-mono text-sm font-bold text-emerald-600">
                {evacuationCenterData?.current_occupancy} slots remaining
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-1 items-start">
            <div className="md:col-span-6 space-y-3.5 text-xs">
              <div className="space-y-1">
                <p className="text-[11px] font-medium text-slate-400">
                  Complete Address
                </p>
                <p className="font-medium text-slate-800 flex items-center gap-1.5 capitalize">
                  <MapPin size={14} className="text-rose-500 shrink-0" />
                  <span>{evacuationCenterData?.complete_address}</span>
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-medium text-slate-400">
                  Contact Officer / Coordinator
                </p>
                <p className="font-medium text-slate-800 flex items-center gap-1.5">
                  <User size={14} className="text-slate-400 shrink-0" />
                  <span>{evacuationCenterData?.emergency_contact_number}</span>
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-medium text-slate-400">
                  Direct Telephone / Hotline
                </p>
                <p className="font-mono font-medium text-slate-800 flex items-center gap-1.5">
                  <Phone size={14} className="text-slate-500 shrink-0" />
                  <span>{evacuationCenterData?.emergency_contact_number}</span>
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-medium text-slate-400">
                  Coordinates
                </p>
                <p className="font-mono text-xs text-slate-600">
                  {evacuationCenterData?.longitude} /{" "}
                  {evacuationCenterData?.latitude}
                </p>
              </div>

              <div className="pt-0.5">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${evacuationCenterData?.latitude},${evacuationCenterData?.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                >
                  <ExternalLink size={13} />
                  <span>Open Directions in Google Maps</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="w-full h-52 rounded-xl border border-slate-200/80 bg-slate-100 overflow-hidden relative z-0">
                {evacuationCenterData?.latitude &&
                  evacuationCenterData?.longitude && (
                    <MapContainer
                      key={evacuationCenterId}
                      center={[
                        Number(evacuationCenterData.latitude),
                        Number(evacuationCenterData.longitude),
                      ]}
                      zoom={16}
                      style={{ height: "100%", width: "100%" }}
                      zoomControl={false}
                      className="z-0"
                    >
                      <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      />
                      <Marker
                        position={[
                          Number(evacuationCenterData.latitude),
                          Number(evacuationCenterData.longitude),
                        ]}
                      />
                    </MapContainer>
                  )}
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-1.5 text-[11px] text-slate-400 font-normal">
            <Calendar size={12} className="text-slate-400 shrink-0" />
            <span>Last Updated: MM/DD/YY, 00:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvacuationCenterViewAll;
