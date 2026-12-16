import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./routes/ProtectedRoute";

/*Auth Section */
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

/*Admin Section */
import AdminLayouts from "./layouts/AdminLayouts";
import Dashboard from "./pages/admin/Dashboard";
import Announcements from "./pages/admin/announcements/Announcements";
import AnnouncementForm from "./pages/admin/announcements/AnnouncementForm";
import CommunityEvents from "./pages/admin/communityEvents/CommunityEvents";
import CommunityEventsForm from "./pages/admin/communityEvents/CommunityEventsForm";
import CommunityReports from "./pages/admin/communityReports/CommunityReports";
import EvacuationCenterDashboard from "./pages/admin/evacuationCenter/EvacuationCenterDashboard";
import EvacuationCenterForm from "./pages/admin/evacuationCenter/EvacuationCenterForm";
import EvacuationCenterMap from "./pages/admin/evacuationCenter/EvacuationCenterMap";
import EvacuationCenterTable from "./pages/admin/evacuationCenter/EvacuationCenterTable";
import EmergencyAlrets from "./pages/admin/emergencyAlerts/EmergencyAlrets";
import EmergencyAlretsForm from "./pages/admin/emergencyAlerts/EmergencyAlretsForm";
import SystemSettings from "./pages/admin/systemSettings/SystemSettings";

/*Clients Section */
import ClientsLayouts from "./layouts/ClientsLayouts";
import CommunityPortal from "./pages/clients/CommunityPortal";
import ResidentProfile from "./pages/clients/components/residentProfile/ResidentProfile";
import ReadMore from "./pages/clients/components/announcements/ReadMore";
import CommunityAnnouncements from "./pages/clients/components/announcements/CommunityAnnouncements";
import Events from "./pages/clients/components/communityEvents/Events";
import OverView from "./pages/clients/OverView";
import ReportCommunityIssue from "./pages/clients/reportCommunityIssue/ReportCommunityIssue";
import AlertsAndAdvisories from "./pages/clients/emergencyAlrets/AlertsAndAdvisories";
import ViewFullAlret from "./pages/clients/emergencyAlrets/ViewFullAlret";
import NotificationCenter from "./pages/clients/components/notificationCenter/NotificationCenter";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route element={<AdminLayouts />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/announcements-form" element={<AnnouncementForm />} />
            <Route path="/communityEvents" element={<CommunityEvents />} />
            <Route
              path="/communityEvents-form"
              element={<CommunityEventsForm />}
            />
            <Route path="/communityReports" element={<CommunityReports />} />
            <Route
              path="/community-reports-view-all/:id"
              element={<CommunityReports />}
            />
            <Route
              path="/evacuation-center-dashboard"
              element={<EvacuationCenterDashboard />}
            />
            <Route
              path="/evacuation-center=form"
              element={<EvacuationCenterForm />}
            />

            <Route
              path="/evacuation-center-map"
              element={<EvacuationCenterMap />}
            />

            <Route
              path="/evacuation-center-table"
              element={<EvacuationCenterTable />}
            />

            <Route path="/emergency-alrets" element={<EmergencyAlrets />} />
            <Route
              path="/emergency-alrets-form"
              element={<EmergencyAlretsForm />}
            />
            <Route path="/system-settings" element={<SystemSettings />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["RESIDENT"]} />}>
          <Route element={<ClientsLayouts />}>
            <Route path="/community-portal" element={<CommunityPortal />} />
            <Route path="/resident-profile" element={<ResidentProfile />} />
            <Route path="/read-more/:id" element={<ReadMore />} />
            <Route
              path="/community-announcement"
              element={<CommunityAnnouncements />}
            />
            <Route path="/community-events/" element={<Events />} />
            <Route path="/overview" element={<OverView />} />
            <Route
              path="/report-community-issue"
              element={<ReportCommunityIssue />}
            />
            <Route
              path="/alrets-and-advisories"
              element={<AlertsAndAdvisories />}
            />
            <Route path="/view-full-alret/:id" element={<ViewFullAlret />} />
            <Route
              path="/notification-center"
              element={<NotificationCenter />}
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
