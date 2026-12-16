import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import type { UpdateProfileType } from "../../../../types/auth.types";
import { useAuthActions } from "../../../../hooks/useAuth.hook";

interface EditProfileProps {
  onClose: () => void;
}

const EditProfile = ({ onClose }: EditProfileProps) => {
  const { getCurrentUser, updateProfiles } = useAuthActions();
  const [userId, setUserId] = useState<string>("");
  const [successfullyMessage, setSuccessfullyMessage] = useState(false);
  const [unsuccessfulMessage, setUnsuccessfulMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profileForm, setProfileForm] = useState<UpdateProfileType>({
    fullLegalName: "",
    mobileNumber: "",
    neighborhoodSector: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    let isMounted = true;

    const fetchUserData = async () => {
      try {
        const respond = await getCurrentUser();

        const user = Array.isArray(respond)
          ? respond.find((item: UpdateProfileType) => item.id)
          : respond;

        if (isMounted && user) {
          if (user.id) {
            setUserId(String(user.id));
          }

          setProfileForm({
            fullLegalName: user.full_legal_name ?? user.fullLegalName ?? "",
            mobileNumber: user.mobile_number ?? user.mobileNumber ?? "",
            neighborhoodSector:
              user.neighborhood_sector ?? user.neighborhoodSector ?? "",
          });
        }
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
        throw error;
      }
    };

    fetchUserData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    if (
      !profileForm.fullLegalName ||
      !profileForm.mobileNumber ||
      !profileForm.neighborhoodSector
    ) {
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
      return;
    }
    try {
      await updateProfiles(userId, profileForm);
      setSuccessfullyMessage(true);
      setTimeout(() => {
        setSuccessfullyMessage(false);
        onClose();
      }, 1500);
    } catch (error) {
      console.error("Failed to update profile:", error);
      setUnsuccessfulMessage(true);
      setTimeout(() => {
        setUnsuccessfulMessage(false);
      }, 4000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200/80 overflow-hidden">
        <div className="px-6 pt-6 pb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Edit Resident Profile
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successfullyMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-4 py-3.5 shadow-xl shadow-slate-900/10 max-w-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-800">
              Sucessfully Change Your Profile Information
            </p>
          </div>
        )}

        {unsuccessfulMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border border-rose-200 bg-white px-4 py-3.5 shadow-xl shadow-slate-900/10 max-w-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <AlertCircle className="h-4 w-4" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-800">
              Unsucessfully Change Your Profile Information
            </p>
          </div>
        )}

        <form onSubmit={handleUpdateProfile} className="px-6 pb-6 space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="fullLegalName"
              className="block text-xs font-semibold text-slate-700"
            >
              Full Legal Name
            </label>
            <input
              id="fullLegalName"
              type="text"
              name="fullLegalName"
              onChange={handleChange}
              value={profileForm.fullLegalName}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="mobileNumber"
              className="block text-xs font-semibold text-slate-700"
            >
              Mobile Phone (for SMS Alerts)
            </label>
            <input
              type="text"
              name="mobileNumber"
              onChange={handleChange}
              value={profileForm.mobileNumber}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="residentialAddress"
              className="block text-xs font-semibold text-slate-700"
            >
              Residential Address
            </label>
            <input
              id="residentialAddress"
              type="text"
              name="neighborhoodSector"
              onChange={handleChange}
              value={profileForm.neighborhoodSector}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
