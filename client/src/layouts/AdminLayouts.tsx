import { Outlet } from "react-router-dom";
import { useState } from "react";
import AdminSidebar from "../pages/admin/components/AdminSidebar";
import AdminNavbar from "../pages/admin/components/AdminNavbar";

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <>
      <div className="min-h-screen">
        <div
          className={`fixed top-0 left-0 h-screen transition-all duration-300 ${
            collapsed ? "w-20" : "w-64"
          }`}
        >
          <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        </div>

        <div
          className={`transition-all duration-300 ${
            collapsed ? "ml-20" : "ml-64"
          }`}
        >
          <AdminNavbar />
          <main className="p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;
