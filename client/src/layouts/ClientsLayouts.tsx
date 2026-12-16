import { Outlet, useLocation } from "react-router-dom";
import ClientsNavbar from "../pages/clients/components/ClientsNavbar";
import ClientsDashboard from "../pages/clients/ClientsDashboard";
import AnnouncementCard from "../pages/clients/components/announcements/AnnouncementCard";
import CommunityEventsCard from "../pages/clients/components/communityEvents/CommunityEventsCard";
import IncidentReportCTA from "../pages/clients/components/incidentReportCTA/IncidentReportCTA";
import ClientsFooter from "../pages/clients/components/ClientsFooter";

const ClientsLayouts = () => {
  const location = useLocation();
  const isHomePortal =
    location.pathname === "/" || location.pathname === "/community-portal";

  return (
    <>
      <div className="min-h-screen bg-slate-50/30 flex flex-col justify-between selection:bg-blue-600 selection:text-white">
        <ClientsNavbar />

        <main className="flex-1 space-y-0">
          {isHomePortal && (
            <>
              <section>
                <ClientsDashboard />
              </section>

              <section>
                <AnnouncementCard />
              </section>

              <section>
                <CommunityEventsCard />
              </section>

              <section>
                <IncidentReportCTA />
              </section>
            </>
          )}

          <Outlet />
        </main>

        <footer>
          <ClientsFooter />
        </footer>
      </div>
    </>
  );
};

export default ClientsLayouts;
