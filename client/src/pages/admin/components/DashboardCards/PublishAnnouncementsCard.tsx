import { Megaphone } from "lucide-react";
import { useAnnouncement } from "../../../../hooks/useAnnouncement.hook";
import type { AnnouncementResponseApi } from "../../../../types/announcement.type";
import { useEffect, useState } from "react";

const PublishAnnouncementsCard = () => {
  const { getAnnouncement } = useAnnouncement();
  const [announcementData, setAnnouncement] = useState<
    AnnouncementResponseApi[]
  >([]);

  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        const respond = await getAnnouncement();
        setAnnouncement(respond);
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
    fetchAnnouncementData();
  }, []);
  return (
    <>
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Published Announcements
          </span>
          <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
            <Megaphone size={18} />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-slate-900">
            {announcementData.length}
          </span>
          <span className="px-3 py-1 text-[11px] font-extrabold text-blue-700 bg-blue-50 rounded-lg border border-blue-200/60 shadow-2xs">
            {announcementData.length} Announcements
          </span>
        </div>
      </div>
    </>
  );
};

export default PublishAnnouncementsCard;
