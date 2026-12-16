import { useEffect, useState } from "react";
import { useAuthActions } from "../../../../hooks/useAuth.hook";
import type { CurrentUserDataApiResponse } from "../../../../types/auth.types";
import EditProfile from "./EditProfile";
import { MapPin, Phone, Calendar, Edit3, CheckCircle2 } from "lucide-react";

const ResidentProfile = () => {
  const { getCurrentUser } = useAuthActions();
  const [currentUserData, setCurrentUserData] =
    useState<CurrentUserDataApiResponse | null>(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  useEffect(() => {
    const fetchCurrentUserData = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUserData(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCurrentUserData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-5">
          <div className="relative shrink-0">
            <div className="h-24 w-24 rounded-2xl bg-slate-100 border border-slate-200/90 flex items-center justify-center shadow-2xs select-none">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-slate-800 uppercase">
                {currentUserData?.full_legal_name
                  ? currentUserData.full_legal_name
                      .trim()
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join("")
                  : ""}
              </span>
            </div>

            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
              <CheckCircle2
                size={18}
                className="text-emerald-500 fill-emerald-50"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight capitalize">
                {currentUserData?.full_legal_name}
              </h1>
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                {currentUserData?.role}
              </span>
              <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-md bg-emerald-50 text-emerald-600 border border-emerald-100">
                Verified Resident
              </span>
            </div>

            <p className="text-xs text-slate-500 font-medium">
              {currentUserData?.email_address}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-medium pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin size={14} className="text-slate-400 shrink-0" />
                <span>{currentUserData?.neighborhood_sector}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone size={14} className="text-slate-400 shrink-0" />
                <span>{currentUserData?.mobile_number}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-0.5">
              <Calendar size={14} className="text-slate-400 shrink-0" />
              <span>
                Resident Since:{" "}
                {currentUserData?.created_at
                  ? new Date(currentUserData.created_at).toLocaleDateString(
                      "en-US",
                      {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      },
                    )
                  : "Loading..."}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
          <button
            type="button"
            onClick={() => setIsEditProfileOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition shadow-sm cursor-pointer"
          >
            <Edit3 size={14} />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase pb-4 mb-2 border-b border-slate-100">
              CIVIC CREDENTIALS
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">
                  Resident ID Number:
                </span>
                <span
                  className="font-bold text-slate-900 font-mono cursor-help"
                  title={currentUserData?.id}
                >
                  {currentUserData?.id
                    ? `${currentUserData.id.slice(0, 8)}...${currentUserData.id.slice(-6)}`
                    : "N/A"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">
                  Registered Sector:
                </span>
                <span className="font-bold text-slate-900 capitalize">
                  {currentUserData?.neighborhood_sector}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Soon:</span>
                <span className="font-bold text-blue-600">None</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">
                  Account Status:
                </span>
                <span className="font-bold text-emerald-600">
                  Active & Verified
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase pb-4 mb-2 border-b border-slate-100">
              EMERGENCY CONTACTS ON FILE
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Soon:</span>
                <span className="font-bold text-slate-900">None</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">
                  Emergency Mobile:
                </span>
                <span className="font-bold text-slate-900">
                  {currentUserData?.mobile_number}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">
                  Special Assistance Flag:
                </span>
                <span className="font-medium text-slate-600">
                  None Recorded
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isEditProfileOpen && (
        <EditProfile onClose={() => setIsEditProfileOpen(false)} />
      )}
    </div>
  );
};

export default ResidentProfile;
