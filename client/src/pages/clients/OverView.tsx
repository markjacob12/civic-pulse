import ResidentPortalOverview from "./components/residentPortalOverview/ResidentPortalOverview";
import OverViewAnnouncements from "./components/overviewAnnouncements/OverViewAnnouncements";
import UpComingEventsOverview from "./components/upComingEventsOverview/UpComingEventsOverview";
import EmergencyAndCivicHotlinesOverview from "./components/emergencyAndCivicHotlinesOverView/EmergencyAndCivicHotlinesOverview";
import CommunityReportOverview from "./components/communityReportOverview/CommunityReportOverview";
import AlretsOverview from "./emergencyAlrets/AlretsOverview";

const OverView = () => {
  return (
    <>
      <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div>
            <ResidentPortalOverview />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-6">
              <AlretsOverview />
              <OverViewAnnouncements />
            </div>

            <div className="space-y-6">
              <UpComingEventsOverview />
              <CommunityReportOverview />
              <EmergencyAndCivicHotlinesOverview />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OverView;
