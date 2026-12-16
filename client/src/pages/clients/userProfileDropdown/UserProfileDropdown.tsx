import { Link, useNavigate } from "react-router-dom";
import { User, Bell, HelpCircle, LogOut } from "lucide-react";
import type { CurrentUserDataApiResponse } from "../../../types/auth.types";
interface UserProfileDropDownProps {
  data: CurrentUserDataApiResponse | null;
}

const UserProfileDropdown = ({ data }: UserProfileDropDownProps) => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("role");
    navigate("/", { replace: true });
  };
  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white shadow-xl border border-slate-200/80 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
      <div className="p-4 border-b border-slate-100">
        <h4 className="text-sm font-bold text-slate-900 truncate capitalize">
          {data?.full_legal_name || "User Name"}
        </h4>

        <p className="text-xs text-slate-500 truncate mt-0.5">
          {data?.email_address || "user@example.com"}
        </p>

        <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[11px] font-semibold border border-blue-100">
          {data?.role || "Verified Resident"}
        </div>
      </div>

      <div className="py-1.5 border-b border-slate-100 text-xs text-slate-700">
        <Link
          to="/resident-profile"
          className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-50 font-medium transition"
        >
          <User size={15} className="text-slate-400" />
          <span>Resident Profile</span>
        </Link>

        <Link
          to="/notification-center"
          className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-50 font-medium transition"
        >
          <Bell size={15} className="text-slate-400" />
          <span>Notification Preferences</span>
        </Link>

        <Link
          to="/report-community-issue"
          className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-50 font-medium transition"
        >
          <HelpCircle size={15} className="text-slate-400" />
          <span>Report Community Issue</span>
        </Link>
      </div>

      <div className="py-1.5 text-xs">
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 font-semibold text-rose-600 hover:bg-rose-50/60 transition cursor-pointer text-left"
        >
          <LogOut size={15} className="text-rose-600" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default UserProfileDropdown;
