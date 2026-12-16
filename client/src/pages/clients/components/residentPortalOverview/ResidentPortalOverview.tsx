import { AlertCircle } from "lucide-react";
import { useAuthActions } from "../../../../hooks/useAuth.hook";
import type { CurrentUserDataApiResponse } from "../../../../types/auth.types";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ResidentPortalOverview = () => {
  const { getCurrentUser } = useAuthActions();
  const [currentUser, setCurrentUser] =
    useState<CurrentUserDataApiResponse | null>(null);
  const greetingsUser = () => {
    const hours = new Date().getHours();

    if (hours < 12) return "Good Moring";
    if (hours < 18) return "Good Afternoon";
    return "Good Evening";
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const respond = await getCurrentUser();
        setCurrentUser(respond);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCurrentUser();
  }, []);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="space-y-1.5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
              RESIDENT PORTAL OVERVIEW
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {greetingsUser()},{" "}
            <span className="capitalize">
              {currentUser?.full_legal_name || "Resident"}
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
            Stay informed with the latest safety advisories, community updates,
            and important public notices in your area.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
        <Link
          to="/report-community-issue"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition duration-150 shadow-xs cursor-pointer shrink-0"
        >
          <AlertCircle size={15} />
          <span>Report Hazard</span>
        </Link>
      </div>
    </div>
  );
};

export default ResidentPortalOverview;
