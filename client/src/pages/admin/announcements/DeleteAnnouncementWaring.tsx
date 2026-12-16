import { Trash2, X } from "lucide-react";

interface DeleteAnnouncementWaringProps {
  onClose: () => void;
  onConfirm?: () => void;
  isLoading?: boolean;
  onSubmitDelete: () => void;
}

const DeleteAnnouncementWaring = ({
  onClose,
  onSubmitDelete,
  isLoading = false,
}: DeleteAnnouncementWaringProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl max-w-sm w-full p-6 space-y-6 relative overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-100 rounded-full blur-2xl pointer-events-none" />

        <button
          onClick={onClose}
          disabled={isLoading}
          className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100/80 transition-all"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center space-y-4 pt-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-100/80 shadow-sm shadow-rose-100 animate-bounce-subtle">
            <Trash2 size={24} />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Delete Announcement
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed px-2">
              This action is permanent and cannot be undone. Are you sure you
              want to remove this bulletin?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="w-full py-2.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl transition-all duration-200 active:scale-95 shadow-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSubmitDelete}
            disabled={isLoading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-md shadow-rose-600/25 transition-all duration-200 active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg
                  className="h-3.5 w-3.5 animate-spin text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Deleting...</span>
              </>
            ) : (
              <span>Yes, Delete</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAnnouncementWaring;
