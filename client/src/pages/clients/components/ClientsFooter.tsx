import { Link } from "react-router-dom";
import { HeartHandshake, PhoneCall, MapPin, Mail } from "lucide-react";
import { useSystemSettings } from "../../../hooks/useSystemSettings.hook";
import type { SystemSettingsApiResponse } from "../../../types/systemSettings.type";
import { useEffect, useState } from "react";

const ClientsFooter = () => {
  const { getSystemSettingsData } = useSystemSettings();
  const [systemSettingsData, setSystemSettingsData] =
    useState<SystemSettingsApiResponse | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchSystemSettingsData = async () => {
      try {
        const respond = await getSystemSettingsData();

        const payload = respond?.data ?? respond;

        const settings = Array.isArray(payload) ? payload[0] : payload;

        if (isMounted && settings) {
          setSystemSettingsData(settings);
        }
      } catch (error) {
        console.error("Failed to fetch system settings:", error);
        throw error;
      }
    };

    fetchSystemSettingsData();

    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <footer className="w-full bg-slate-950 text-slate-300 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold shadow-sm shadow-blue-600/30">
                CP
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                CivicPulse
              </span>
            </div>

            <p className="text-slate-400 text-[11px] leading-relaxed max-w-xs">
              Official unified emergency alert and community communication
              platform. Providing verified public advisories, real-time
              emergency updates, disaster response information, and essential
              community services.
            </p>

            <div className="inline-flex items-center gap-1.5 text-emerald-400 font-medium text-[11px]">
              <HeartHandshake size={14} className="shrink-0" />
              <span>Keeping Communities Safe and Informed</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold tracking-wider text-white uppercase text-[11px] mb-3.5">
              COMMUNITY NAVIGATION
            </h3>
            <ul className="space-y-2 text-slate-400 text-[11px]">
              <li>
                <Link
                  to="/announcements"
                  className="hover:text-white transition"
                >
                  Public Announcements
                </Link>
              </li>
              <li>
                <Link
                  to="/emergencyAlerts"
                  className="hover:text-white transition"
                >
                  Emergency Alerts & Advisories
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition">
                  Civic Calendar & Assemblies
                </Link>
              </li>
              <li>
                <Link to="/reportIssue" className="hover:text-white transition">
                  Report Road / Drainage Hazard
                </Link>
              </li>
              <li>
                <Link to="/overview" className="hover:text-white transition">
                  Resident Profile & Verification
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold tracking-wider text-white uppercase text-[11px] mb-3.5">
              EMERGENCY HOTLINES (24/7)
            </h3>
            <ul className="space-y-2.5 text-[11px] mb-4">
              <li className="flex items-center gap-2 text-slate-300">
                <PhoneCall size={13} className="text-rose-500 shrink-0" />
                <span>
                  Disaster Risk Unit:{" "}
                  <strong className="text-white font-bold">
                    {systemSettingsData?.disaster_office_phone ||
                      "Emergency Hotline"}
                  </strong>
                </span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <PhoneCall size={13} className="text-amber-500 shrink-0" />
                <span>
                  Bureu of Fire Protection:{" "}
                  <strong className="text-white font-bold">
                    {systemSettingsData?.bureau_of_fire_protection_phone ||
                      "Emergency Hotline"}
                  </strong>
                </span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <PhoneCall size={13} className="text-blue-500 shrink-0" />
                <span>
                  Police Precinct:{" "}
                  <strong className="text-white font-bold">
                    {systemSettingsData?.police_precinct_desk_phone ||
                      "Emergency Hotline"}
                  </strong>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold tracking-wider text-white uppercase text-[11px] mb-3.5">
              MUNICIPAL OPERATIONS CENTER
            </h3>
            <ul className="space-y-2.5 text-slate-400 text-[11px] mb-5">
              <li className="flex items-start gap-2">
                <MapPin size={13} className="text-slate-500 shrink-0 mt-0.5" />
                <span className="capitalize">
                  <span className="capitalize">
                    {systemSettingsData?.physical_command_center_address ||
                      "Office Address Not Available"}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-slate-500 shrink-0" />
                <span>
                  <span>
                    {systemSettingsData?.official_municipal_email ||
                      "Official Email Not Available"}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 bg-slate-950/60 py-4 text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            &copy; 2026 CivicPulse. All rights reserved. Public Safety and
            Community Communication System.
          </p>
          <div className="flex items-center space-x-4 text-slate-400">
            <span className="hover:text-slate-200 transition cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-slate-200 transition cursor-pointer">
              Accessibility
            </span>
            <span className="hover:text-slate-200 transition cursor-pointer">
              Emergency Guidelines
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ClientsFooter;
