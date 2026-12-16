import { useEffect, useState } from "react";
import {
  Shield,
  PhoneCall,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { SystemSettingsType } from "../../../types/systemSettings.type";
import type { SystemSettingsApiResponse } from "../../../types/systemSettings.type";
import { useSystemSettings } from "../../../hooks/useSystemSettings.hook";

const SystemSettings = () => {
  const { createSystemSettings, getSystemSettingsData } = useSystemSettings();
  const [systemSettingsForm, setSystemSettingsForm] =
    useState<SystemSettingsType>({
      communityJurisdictionName: "",
      officialMunicipalEmail: "",
      physicalCommandCenterAddress: "",
      disasterOfficePhone: "",
      bureauofFireProtection: "",
      ambulanceAndTraumaEMSPhone: "",
      policePrecinctDeskPhone: "",
    });

  const [userId, setUserId] = useState<string>("");

  const [successfullyMessage, setSuccessfullyMessage] = useState(false);
  const [unsuccessfulMessage, setUnsuccessfulMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setSystemSettingsForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    if (
      !systemSettingsForm.communityJurisdictionName ||
      !systemSettingsForm.officialMunicipalEmail ||
      !systemSettingsForm.physicalCommandCenterAddress
    ) {
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
    }
    try {
      await createSystemSettings(systemSettingsForm);
      setSuccessfullyMessage(true);
      setTimeout(() => {
        setSuccessfullyMessage(false);
      }, 4000);
    } catch (error) {
      console.error("Failed to update profile:", error);
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchSystemSettingsData = async () => {
      try {
        const respond = await getSystemSettingsData();
        const user = Array.isArray(respond)
          ? respond.find((list: SystemSettingsApiResponse) => list.id)
          : respond;

        if (isMounted && user) {
          if (user.id) {
            setUserId(String(user.id));
          }
        }

        setSystemSettingsForm({
          communityJurisdictionName: user.community_jurisdiction_name,
          officialMunicipalEmail: user.official_municipal_email,
          physicalCommandCenterAddress: user.physical_command_center_address,
          disasterOfficePhone: user.disaster_office_phone,
          bureauofFireProtection: user.bureau_of_fire_protection_phone,
          ambulanceAndTraumaEMSPhone: user.ambulance_trauma_ems_phone,
          policePrecinctDeskPhone: user.police_precinct_desk_phone,
        });
      } catch (error) {
        console.error("Failed to fetch system settings data");
        throw error;
      }
    };
    fetchSystemSettingsData();
    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="border-b border-slate-200/80 pb-5">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            System Administration &amp; Hotline Configuration
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Configure civic jurisdiction profile, emergency dispatch telephone
            numbers, and alert gateway settings.
          </p>
        </div>

        {successfullyMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-5 py-3.5 shadow-2xl shadow-slate-900/15 w-[90%] max-w-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-800">
              System settings saved successfully.
            </p>
          </div>
        )}

        {unsuccessfulMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rose-200 bg-white px-5 py-3.5 shadow-2xl shadow-slate-900/15 w-[90%] max-w-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <AlertCircle className="h-4 w-4" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-800">
              Failed to save system settings.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-5">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <Shield className="w-4 h-4 text-blue-600 shrink-0" />
              <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                Community Identity &amp; Operations Office
              </h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="jurisdictionName"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Community / Jurisdiction Name
                </label>
                <input
                  type="text"
                  name="communityJurisdictionName"
                  onChange={handleChange}
                  value={systemSettingsForm.communityJurisdictionName}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="municipalEmail"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Official Municipal Email
                  </label>
                  <input
                    type="email"
                    onChange={handleChange}
                    value={systemSettingsForm.officialMunicipalEmail}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="commandCenterAddress"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Physical Command Center Address
                  </label>
                  <input
                    type="text"
                    name="physicalCommandCenterAddress"
                    onChange={handleChange}
                    value={systemSettingsForm.physicalCommandCenterAddress}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-5">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <PhoneCall className="w-4 h-4 text-red-500 shrink-0" />
              <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                Emergency Hotlines (Displayed to All Residents)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="mdrrmoPhone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Disaster Office (MDRRMO) Phone
                </label>
                <input
                  type="text"
                  name="disasterOfficePhone"
                  value={systemSettingsForm.disasterOfficePhone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="bfpHotline"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Bureau of Fire Protection Hotline
                </label>
                <input
                  type="text"
                  name="bureauofFireProtection"
                  onChange={handleChange}
                  value={systemSettingsForm.bureauofFireProtection}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="emsHotline"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Ambulance &amp; Trauma EMS Hotline
                </label>
                <input
                  type="text"
                  name="ambulanceAndTraumaEMSPhone"
                  onChange={handleChange}
                  value={systemSettingsForm.ambulanceAndTraumaEMSPhone}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="policePhone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Police Precinct Desk Phone
                </label>
                <input
                  type="text"
                  name="policePrecinctDeskPhone"
                  onChange={handleChange}
                  value={systemSettingsForm.policePrecinctDeskPhone}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                />
              </div>
            </div>
          </section>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/70 disabled:cursor-not-allowed px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Settings...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save System Settings</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SystemSettings;
