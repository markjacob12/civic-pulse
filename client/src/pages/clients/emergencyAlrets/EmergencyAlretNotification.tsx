import {
  AlertCircle,
  AlertTriangle,
  Compass,
  ChevronRight,
  ChevronLeft,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmergencyAlret } from "../../../hooks/useEmergencyAlret.hook";
import type { EmergencyAlretApiResponse } from "../../../types/emergencyAlret.type";

const EmergencyAlretNotification = () => {
  const navigate = useNavigate();
  const { getEmergencyAlret } = useEmergencyAlret();
  const [emergencyAlretData, setEmergencyAlretData] = useState<
    EmergencyAlretApiResponse[]
  >([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const fetchEmergecnyAlretData = async () => {
      try {
        const respond = await getEmergencyAlret();
        setEmergencyAlretData(respond);
      } catch (error) {
        console.error(error);
      }
    };
    fetchEmergecnyAlretData();
  }, []);

  const handleViewFullAlret = (id: string | null) => {
    if (!id) return;
    navigate(`/view-full-alret/${id}`);
  };

  const activeAlerts = emergencyAlretData.filter(
    (item) => item.status?.trim().toLowerCase() === "active",
  );

  if (!isVisible || activeAlerts.length === 0) return null;

  const safeIndex = currentIndex % activeAlerts.length;
  const currentAlert = activeAlerts[safeIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? activeAlerts.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeAlerts.length);
  };

  return (
    <>
      <div
        className={`w-full text-white px-4 sm:px-6 py-4 shadow-md border-b transition-colors ${
          currentAlert.severity_level?.toLowerCase().includes("critical")
            ? "bg-[#b90000] border-red-950/30"
            : currentAlert.severity_level?.toLowerCase().includes("high")
              ? "bg-amber-700 border-amber-950/30"
              : "bg-blue-700 border-blue-950/30"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
            <div
              className={`shrink-0 w-11 h-11 rounded-lg border flex items-center justify-center ${
                currentAlert.severity_level?.toLowerCase().includes("critical")
                  ? "bg-[#990000] border-red-400/20"
                  : currentAlert.severity_level?.toLowerCase().includes("high")
                    ? "bg-amber-800 border-amber-300/20"
                    : "bg-blue-800 border-blue-300/20"
              }`}
            >
              <AlertCircle className="w-6 h-6 text-white/90" />
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded ${
                    currentAlert.severity_level
                      ?.toLowerCase()
                      .includes("critical")
                      ? "bg-[#7a0000] text-white"
                      : currentAlert.severity_level
                            ?.toLowerCase()
                            .includes("high")
                        ? "bg-amber-950/70 text-amber-100"
                        : "bg-blue-950/70 text-blue-100"
                  }`}
                >
                  <AlertTriangle
                    className={`w-3.5 h-3.5 ${
                      currentAlert.severity_level
                        ?.toLowerCase()
                        .includes("critical")
                        ? "fill-white text-[#7a0000]"
                        : currentAlert.severity_level
                              ?.toLowerCase()
                              .includes("high")
                          ? "fill-amber-200 text-amber-900"
                          : "fill-blue-200 text-blue-900"
                    }`}
                  />
                  {currentAlert.severity_level}
                </span>

                <span
                  className={`text-xs ${
                    currentAlert.severity_level
                      ?.toLowerCase()
                      .includes("critical")
                      ? "text-red-100/80"
                      : currentAlert.severity_level
                            ?.toLowerCase()
                            .includes("high")
                        ? "text-amber-100/80"
                        : "text-blue-100/80"
                  }`}
                >
                  Issued:{" "}
                  {currentAlert.created_at
                    ? new Date(currentAlert.created_at).toLocaleTimeString(
                        "en-US",
                        {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        },
                      )
                    : "Just now"}
                </span>

                {activeAlerts.length > 1 && (
                  <div className="inline-flex items-center gap-1 bg-black/25 border border-white/15 rounded-full px-1.5 py-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous alert"
                      className="p-0.5 hover:bg-white/15 rounded-full transition cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1 tabular-nums">
                      {safeIndex + 1} / {activeAlerts.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next alert"
                      className="p-0.5 hover:bg-white/15 rounded-full transition cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <h3 className="text-base font-bold leading-tight text-white capitalize truncate">
                {currentAlert.emergency_alret_title}
              </h3>
              <p
                className={`text-xs leading-snug capitalize line-clamp-1 ${
                  currentAlert.severity_level
                    ?.toLowerCase()
                    .includes("critical")
                    ? "text-red-100/90"
                    : currentAlert.severity_level
                          ?.toLowerCase()
                          .includes("high")
                      ? "text-amber-100/95"
                      : "text-blue-100/95"
                }`}
              >
                {currentAlert.emergency_description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full lg:w-auto justify-start lg:justify-end shrink-0">
            <button
              type="button"
              onClick={() => handleViewFullAlret(currentAlert.id)}
              className="inline-flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              Evacuation Map
            </button>

            <button
              type="button"
              onClick={() => setIsVisible(false)}
              aria-label="Close alert"
              className={`p-2 transition cursor-pointer ml-auto lg:ml-1 ${
                currentAlert.severity_level?.toLowerCase().includes("critical")
                  ? "text-red-200 hover:text-white"
                  : currentAlert.severity_level?.toLowerCase().includes("high")
                    ? "text-amber-200 hover:text-white"
                    : "text-blue-200 hover:text-white"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmergencyAlretNotification;
