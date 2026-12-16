import {
  Mail,
  Lock,
  Shield,
  Siren,
  MapPin,
  UsersRound,
  Check,
  Bell,
  Phone,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthActions } from "../../hooks/useAuth.hook";
import type { RegisterType } from "../../types/auth.types";
import Logo from "../../assets/Logo.png";

const Register = () => {
  const { register } = useAuthActions();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isAgree, setIsAgree] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isUnsuccessfully, setIsUnsuccessfully] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<RegisterType>({
    fullLegalName: "",
    emailAddress: "",
    mobileNumber: "",
    neighborhoodSector: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (
      !formData.fullLegalName ||
      !formData.emailAddress ||
      !formData.mobileNumber ||
      !formData.neighborhoodSector ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setIsUnsuccessfully(true);
      setTimeout(() => {
        setIsUnsuccessfully(false);
      }, 4000);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      setIsUnsuccessfully(true);
      return;
    }

    if (!isAgree) {
      setError("You must agree to the Terms of Service and Privacy Policy.");
      setIsUnsuccessfully(true);
      return;
    }
    setIsLoading(true);
    setIsSuccess(false);

    const { confirmPassword, ...dataToSubmit } = formData;
    try {
      await register(dataToSubmit);
      setIsSuccess(true);
      navigate("/community-portal");
      setFormData({
        fullLegalName: "",
        emailAddress: "",
        mobileNumber: "",
        neighborhoodSector: "",
        password: "",
        confirmPassword: "",
      });
      setIsAgree(false);
    } catch (error: any) {
      console.error(error);
      setIsUnsuccessfully(true);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    }
  };

  return (
    <>
      <div className="flex min-h-screen w-full flex-col lg:flex-row bg-white text-gray-800">
        <div className="flex flex-1 flex-col justify-between p-8 sm:p-12 lg:p-16">
          <div className="flex items-center justify-end text-xs text-gray-500">
            <span className="font-medium text-gray-400">
              Citizen Enrollment
            </span>
          </div>

          <div className="mx-auto w-full max-w-md py-8">
            <div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={Logo}
                    alt="Logo"
                    className="h-14 w-auto object-contain"
                  />
                  <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600 border border-blue-100">
                    Official Portal
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-sm text-gray-500">
                Community Announcement & Emergency Alert Hub
              </p>
            </div>

            <div className="mt-6">
              <h1 className="text-2xl font-extrabold text-gray-900">
                Sign in to your account
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Stay informed. Stay prepared. Stay connected with your
                community.
              </p>
            </div>

            {error && (
              <div className="mt-4 flex items-center space-x-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800 shadow-sm animate-fade-in">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white shrink-0">
                  <X size={18} />
                </span>
                <div>
                  <h3 className="text-xs font-bold">
                    Account Creation Failed!
                  </h3>
                  <p className="mt-0.5 text-[11px] text-rose-700">{error}</p>
                </div>
              </div>
            )}

            {isUnsuccessfully && (
              <div className="mt-4 flex items-center space-x-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800 shadow-sm animate-fade-in">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white shrink-0">
                  <X size={18} />
                </span>
                <div>
                  <h3 className="text-xs font-bold">
                    Account Creation Failed!
                  </h3>
                  <p className="mt-0.5 text-[11px] text-rose-700">
                    Unable to create your CivicPulse resident account. Please
                    check your details and try again.
                  </p>
                </div>
              </div>
            )}

            {isSuccess && (
              <div className="mt-4 flex items-center space-x-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 shadow-sm animate-fade-in">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white shrink-0">
                  <Check size={18} />
                </span>
                <div>
                  <h3 className="text-xs font-bold">
                    Account Created Successfully!
                  </h3>
                  <p className="mt-0.5 text-[11px] text-emerald-700">
                    Welcome to CivicPulse. Please check your email to verify
                    your resident account.
                  </p>
                </div>
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-semibold text-gray-700">
                  Full Legal Name <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    name="fullLegalName"
                    onChange={handleChange}
                    value={formData.fullLegalName}
                    placeholder="e.g. Elena Soriano"
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-xs text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    name="emailAddress"
                    onChange={handleChange}
                    value={formData.emailAddress}
                    placeholder="elena.soriano@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-xs text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-semibold text-gray-700">
                      Mobile Phone
                    </label>
                    <span className="text-[10px] text-gray-400">
                      SMS Alerts
                    </span>
                  </div>
                  <div className="relative mt-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                      <Phone size={16} />
                    </span>
                    <input
                      type="text"
                      name="mobileNumber"
                      onChange={handleChange}
                      value={formData.mobileNumber}
                      placeholder="+63 917 555 0100"
                      className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-xs text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700">
                    Neighborhood / Sector
                  </label>
                  <div className="relative mt-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                      <MapPin size={16} />
                    </span>
                    <input
                      type="text"
                      name="neighborhoodSector"
                      onChange={handleChange}
                      value={formData.neighborhoodSector}
                      placeholder="e.g. Sector 2, Pine Crest"
                      className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-xs text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                    <Lock size={18} />
                  </span>
                  <input
                    type="password"
                    name="password"
                    onChange={handleChange}
                    value={formData.password}
                    autoCapitalize="off"
                    autoComplete="new-password"
                    placeholder="Enter your account password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-10 pl-10 text-xs text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                    <Lock size={18} />
                  </span>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-10 pl-10 text-xs text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  checked={isAgree}
                  onChange={(e) => setIsAgree(e.target.checked)}
                  id="terms"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label
                  htmlFor="terms"
                  className="text-xs text-gray-600 select-none"
                >
                  I agree to the{" "}
                  <span className="text-blue-600 hover:underline cursor-pointer">
                    CivicPulse Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-blue-600 hover:underline cursor-pointer">
                    Citizen Privacy Policy
                  </span>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-blue-600 py-3 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin text-white"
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
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Resident Account</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-gray-500">
              Already have an account?{" "}
              <a href="/" className="font-medium text-blue-600 hover:underline">
                Sign in
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-400 pt-6 border-t border-gray-100 gap-2">
            <span>Official Civic Service Platform · ISO 27001 Aligned</span>
            <div className="space-x-3">
              <a href="#help" className="hover:text-gray-600">
                Need Help?
              </a>
              <span>·</span>
              <a href="#emergency" className="hover:text-gray-600">
                Emergency 911
              </a>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-1 flex-col justify-between bg-[#0b1329] p-12 text-white">
          <div>
            <div className="inline-flex items-center space-x-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
              <span className="text-blue-400">
                <Shield size={16} />
              </span>
              <span>Official Public Safety & Advisory Network</span>
            </div>
          </div>

          <div className="my-auto max-w-lg py-8">
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Rapid emergency broadcast & verified community communications.
            </h2>
            <p className="mt-4 text-xs text-gray-400 leading-relaxed">
              CivicPulse coordinates municipal alerts, real-time evacuation
              routing, and official advisories to keep residents informed,
              prepared, and safe during critical incidents.
            </p>

            <div className="mt-8 space-y-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10">
                <div className="flex items-start space-x-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 text-sm">
                    <Siren />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-white">
                      Instant Emergency Sirens & Alerts
                    </h3>
                    <p className="mt-1 text-[11px] text-gray-400 leading-relaxed">
                      Direct SMS, push, and broadcast warnings for severe
                      weather, seismic events, and civil safety advisories.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10">
                <div className="flex items-start space-x-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 text-sm">
                    <MapPin />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-white">
                      Evacuation Routing & Shelter Capacity
                    </h3>
                    <p className="mt-1 text-[11px] text-gray-400 leading-relaxed">
                      Live perimeter maps, shelter occupancy tracking, and
                      household digital triage passes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10">
                <div className="flex items-start space-x-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-400 text-sm">
                    <UsersRound />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-white">
                      Citizen Incident Reporting
                    </h3>
                    <p className="mt-1 text-[11px] text-gray-400 leading-relaxed">
                      Report infrastructure hazards, storm damage, and flooding
                      directly to municipal maintenance teams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400 pt-6 border-t border-white/10">
            <div className="flex items-center space-x-2">
              <span className="text-emerald-400">
                {" "}
                <Check size={18} />
              </span>
              <span>Encrypted Citizen Records</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-blue-400">
                {" "}
                <Bell size={18} />
              </span>
              <span>24/7 Dispatch Readiness</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
