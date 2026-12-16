import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Megaphone,
  TriangleAlert,
  Building2,
  Calendar,
  FileQuestionMark,
  Settings,
  Menu,
  LogOut,
  Radio,
  ArrowRight,
  Shield,
  MapPinned,
} from "lucide-react";
import Logo2 from "../../../assets/Logo2.png";
import { useAuthActions } from "../../../hooks/useAuth.hook";
import { useEffect, useState } from "react";
import type { CurrentUserDataApiResponse } from "../../../types/auth.types";

interface AdminSidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const AdminSidebar = ({ collapsed, setCollapsed }: AdminSidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCurrentUser } = useAuthActions();
  const [currentUserData, setCurrentUserData] =
    useState<CurrentUserDataApiResponse | null>(null);

  const handelLagout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/", { replace: true });
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUserData(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCurrentUser();
  }, []);

  return (
    <>
      <div
        className={`h-screen bg-[#070b19] text-slate-300 flex flex-col justify-between border-r border-slate-800/80 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div>
          <div className="p-4 border-b border-slate-800/60">
            <div
              className={`flex flex-col ${
                collapsed ? "items-center gap-3" : "items-start gap-2"
              }`}
            >
              <div
                className={`w-full flex items-center ${
                  collapsed ? "justify-center" : "justify-between"
                }`}
              >
                <img
                  src={Logo2}
                  alt="Logo"
                  className={`${
                    collapsed ? "w-13 h-10" : "w-30 h-14"
                  } object-contain transition-all`}
                />

                <button
                  type="button"
                  onClick={() => setCollapsed(!collapsed)}
                  className="p-2 rounded-xl hover:bg-white/10 text-slate-300 transition cursor-pointer"
                  title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                >
                  <Menu size={20} />
                </button>
              </div>

              {!collapsed && (
                <div className="overflow-hidden flex flex-col justify-center pl-3">
                  <p className="text-[9px] text-blue-400 font-semibold tracking-wider">
                    ADMIN OPS CENTER
                  </p>
                </div>
              )}
            </div>
          </div>

          <nav className="flex flex-col gap-1.5 px-3 py-4 overflow-y-auto max-h-[calc(100vh-320px)] custom-scrollbar">
            {!collapsed && (
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold px-3 mb-1">
                OPERATIONS
              </p>
            )}

            <Link
              to="/Dashboard"
              title={collapsed ? "Dashboard" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/Dashboard"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <LayoutDashboard size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Dashboard</span>
              )}
            </Link>

            <Link
              to="/evacuation-center-dashboard"
              title={collapsed ? "Evacuation Allocation" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/evacuation-center-dashboard"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Building2 size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Evacuation Center</span>
              )}
            </Link>

            <Link
              to="/evacuation-center-map"
              title={collapsed ? "Evacuation Center Map" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/evacuation-center-map"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <MapPinned size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Evacuation Center Map</span>
              )}
            </Link>

            <Link
              to="/announcements"
              title={collapsed ? "Announcement" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/announcements"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Megaphone size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Announcement</span>
              )}
            </Link>

            <Link
              to="/emergency-alrets"
              title={collapsed ? "Emergency Alerts" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/emergency-alrets"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <TriangleAlert size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Emergency Alerts</span>
              )}
            </Link>
            <Link
              to="/communityEvents"
              title={collapsed ? "Community Events" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/communityEvents"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Calendar size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Community Events</span>
              )}
            </Link>

            <Link
              to="/communityReports"
              title={collapsed ? "Community Reports" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/communityReports"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <FileQuestionMark size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">Community Reports</span>
              )}
            </Link>

            <Link
              to="/system-settings"
              title={collapsed ? "System Settings" : ""}
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3.5"
              } py-3 rounded-2xl transition-all duration-200 ${
                location.pathname === "/settings"
                  ? "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Settings size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm truncate">System Settings</span>
              )}
            </Link>
          </nav>
        </div>

        <div className="p-3 border-t border-slate-800/80 bg-[#070b19] space-y-3">
          {!collapsed && (
            <div className="rounded-2xl border border-rose-950/80 bg-rose-950/30 p-3.5 shadow-sm">
              <div className="flex items-center gap-2 text-rose-500">
                <Radio size={16} className="animate-pulse" />
                <span className="text-xs font-bold text-rose-500">
                  Rapid Broadcast
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400 leading-snug">
                Trigger emergency SMS & siren push to all registered residents.
              </p>
              <Link
                to="/emergency-alrets"
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition shadow-md shadow-rose-600/25 cursor-pointer"
              >
                <span>Dispatch Alert</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          <div
            className={`flex items-center p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800/60 ${
              collapsed ? "justify-center" : "justify-between"
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-blue-900/50 border border-blue-700/50 shrink-0 flex items-center justify-center text-blue-400 shadow-inner">
                <Shield size={18} />
              </div>

              {!collapsed && (
                <div className="overflow-hidden">
                  <p className="text-white text-xs font-bold truncate capitalize">
                    {currentUserData?.full_legal_name || "Admin User"}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {currentUserData?.role || "Organizer"}
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <button
                type="button"
                onClick={handelLagout}
                className="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition cursor-pointer shrink-0"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;
