import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Radio,
  ArrowLeft,
  MapPin,
  Building2,
  FileText,
  ShieldAlert,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import EmergencyAlretPreview from "./EmergencyAlretPreview";
import type { EmergencyAlretsType } from "../../../types/emergencyAlret.type";
import type { EvacuationCenterApiResponse } from "../../../types/evacuationCenter.type";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import { useEvacuationCenter } from "../../../hooks/useEvacuationCenter.hook";

const EmergencyAlretsForm = () => {
  const { createEmergencyAlret } = useEmergencyAlret();
  const { getEvacuationCenterDataAdmin } = useEvacuationCenter();
  const [emergencyAlretData, setEmergencyAlretData] =
    useState<EmergencyAlretsType>({
      emergencyAlretsTitle: "",
      emergencyType: "",
      severityLevel: "",
      affectedBarngay: "",
      recommendEvacuationCenter: "",
      emergencyDescription: "",
    });
  const [evacuationCenterData, setEvacuationCenterData] = useState<
    EvacuationCenterApiResponse[]
  >([]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setEmergencyAlretData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [isLoading, setisLoading] = useState(false);
  const [successfullyMessage, setSuccessfullyMessage] = useState(false);
  const [unsuccessfulMessage, setUnsuccessfulMessage] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !emergencyAlretData.emergencyAlretsTitle ||
      !emergencyAlretData.emergencyType ||
      !emergencyAlretData.severityLevel
    ) {
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
      return;
    }

    setisLoading(true);
    try {
      await createEmergencyAlret(emergencyAlretData);
      setSuccessfullyMessage(true);
      setTimeout(() => {
        setSuccessfullyMessage(false);
      }, 4000);
      setEmergencyAlretData({
        emergencyAlretsTitle: "",
        emergencyType: "",
        severityLevel: "",
        affectedBarngay: "",
        recommendEvacuationCenter: "",
        emergencyDescription: "",
      });
    } catch (error) {
      console.error(error);
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
    } finally {
      setisLoading(false);
    }
  };
  useEffect(() => {
    const fetchEvacuationCenterData = async () => {
      try {
        const response = await getEvacuationCenterDataAdmin();
        setEvacuationCenterData(response);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchEvacuationCenterData();
  }, []);

  return (
    <div className="w-full min-h-screen bg-slate-50/70 py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="pb-5 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <Link
              to="/emergency-alrets"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Broadcast Center</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-200/80 text-red-600 flex items-center justify-center shrink-0">
                <Radio size={18} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  Dispatch Emergency Alert
                </h1>
                <p className="text-xs text-slate-500 font-medium">
                  Broadcast critical warnings, evacuation orders, and safety
                  protocols to residents.
                </p>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200/70 text-red-700 text-xs font-semibold self-start sm:self-center">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            <span>Live Municipal Broadcast Channel</span>
          </div>
        </div>

        {successfullyMessage && (
          <div className="fixed bottom-5 right-5 z-60 w-full max-w-sm bg-white rounded-2xl border border-emerald-200/80 shadow-xl p-4 flex items-center gap-3 animate-[slideUp_0.3s_ease-out]">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 size={17} />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-semibold text-slate-900">
                Emergency Alert Created
              </h4>
              <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-relaxed">
                {successfullyMessage}
              </p>
            </div>
          </div>
        )}

        {unsuccessfulMessage && (
          <div className="fixed bottom-5 right-5 z-60 w-full max-w-sm bg-white rounded-2xl border border-rose-200/80 shadow-xl p-4 flex items-center gap-3 animate-[slideUp_0.3s_ease-out]">
            <div className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200/70 text-rose-600 flex items-center justify-center shrink-0">
              <AlertCircle size={17} />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-semibold text-slate-900">
                Failed to Create Emergency Alert
              </h4>
              <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-relaxed">
                {unsuccessfulMessage}
              </p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden">
            <div className="p-6 sm:p-7 space-y-5 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <ShieldAlert size={14} className="text-red-500" />
                <span>1. Alert Classification & Urgency</span>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Emergency Alert Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="emergencyAlretsTitle"
                  onChange={handleChange}
                  value={emergencyAlretData.emergencyAlretsTitle}
                  placeholder="e.g., Typhoon Flood Warning: Coastal Surge Advisory"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Emergency Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="emergencyType"
                    onChange={handleChange}
                    value={emergencyAlretData.emergencyType}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all cursor-pointer"
                  >
                    <option value="">Select incident category...</option>
                    <option value="Flood">Flood & Storm Surge</option>
                    <option value="Typhoon">Typhoon / Severe Weather</option>
                    <option value="Fire">Fire Emergency</option>
                    <option value="Earthquake">Earthquake / Aftershock</option>
                    <option value="Landslide">Landslide Warning</option>
                    <option value="Medical">Public Health / Medical</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Severity Level <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="severityLevel"
                    onChange={handleChange}
                    value={emergencyAlretData.severityLevel}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all cursor-pointer"
                  >
                    <option value="">Select urgency level...</option>
                    <option value="Advisory ">
                      Advisory (Monitor Situation)
                    </option>
                    <option value="Moderate">
                      Moderate (Prepare to Evacuate)
                    </option>
                    <option value="High Emergency">
                      High (Preemptive Evacuation)
                    </option>
                    <option value="Critical Emergency">
                      Critical (Mandatory Evacuation)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <MapPin size={14} className="text-blue-500" />
                <span>2. Target Area & Shelter Assignment</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Affected Barangay or Zone{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      name="affectedBarngay"
                      onChange={handleChange}
                      value={emergencyAlretData.affectedBarngay}
                      placeholder="e.g., Ligtong I-IV & Wawa Coastal Belt"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Recommended Evacuation Center{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />

                    <select
                      name="recommendEvacuationCenter"
                      onChange={handleChange}
                      value={emergencyAlretData.recommendEvacuationCenter}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                    >
                      <option value="">Choose designated shelter...</option>
                      {evacuationCenterData.map((list, index) => (
                        <option key={index} value={list.evacution_ceneter_name}>
                          {list.evacution_ceneter_name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <FileText size={14} className="text-slate-500" />
                <span>3. Safety Guidelines & Resident Instructions</span>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Emergency Description & Instructions{" "}
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  name="emergencyDescription"
                  onChange={handleChange}
                  value={emergencyAlretData.emergencyDescription}
                  placeholder="Provide essential safety instructions, Go-Bag reminders, transport staging locations, and emergency hotlines..."
                  className="w-full p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 bg-slate-50/80 border-t border-slate-200/80 flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Publishing Alert...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Publish Emergency Alert</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="lg:col-span-4">
            <EmergencyAlretPreview />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmergencyAlretsForm;
