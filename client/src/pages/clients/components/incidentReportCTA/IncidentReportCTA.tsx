import { Link } from "react-router-dom";

const IncidentReportCTA = () => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-blue-900 via-slate-900 to-slate-950 p-6 sm:p-8 shadow-lg border border-slate-800">
          <span className="text-[10px] font-bold tracking-wider text-blue-400 uppercase">
            CIVIC ENGAGEMENT & INFRASTRUCTURE
          </span>

          <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-white tracking-tight max-w-2xl leading-snug">
            Notice a Clogged Drain, Broken Streetlight, or Road Hazard?
          </h2>

          <p className="mt-2 text-xs text-slate-300 max-w-xl leading-relaxed">
            Submit a geo-tagged incident report directly to municipal
            maintenance teams. Track resolution milestones in real time from
            your resident dashboard.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Link
              to="/report-community-issue"
              className="px-4 py-2.5 text-[11px] font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-all duration-200 shadow-sm active:scale-95 cursor-pointer uppercase tracking-wide"
            >
              FILE AN INCIDENT REPORT
            </Link>

            <Link
              to="/overview"
              className="px-4 py-2.5 text-[11px] font-medium text-slate-200 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Go to Resident Dashboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IncidentReportCTA;
