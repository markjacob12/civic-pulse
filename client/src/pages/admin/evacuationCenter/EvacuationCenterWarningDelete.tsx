import { AlertTriangle, Trash2, X, Loader2 } from "lucide-react";

interface EvacuationCenterWaringDeleteProp {
  isLoading: boolean;
  submitDelete: () => void;
  onClose: () => void;
}

const EvacuationCenterWarningDelete = ({
  submitDelete,
  isLoading,
  onClose,
}: EvacuationCenterWaringDeleteProp) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden">
        <div className="p-6 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200/80 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle size={20} />
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 space-y-1.5">
            <h2 className="text-base font-semibold text-slate-900">
              Delete Evacuation Center?
            </h2>
            <p className="text-xs text-slate-500 font-normal leading-relaxed">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-slate-800">
                Center Name Placeholder
              </span>
              ? This action is permanent and will remove all associated capacity
              and location records.
            </p>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-rose-50/70 border border-rose-200/60 text-[11px] font-medium text-rose-700 leading-relaxed">
            Residents will no longer see this shelter on the public emergency
            map once deleted.
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200/80 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={isLoading}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={submitDelete}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400 disabled:cursor-not-allowed text-xs font-semibold text-white shadow-2xs transition-colors cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 size={14} />
                <span>Yes, Delete Center</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EvacuationCenterWarningDelete;
