import { Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuthActions } from "../../../../hooks/useAuth.hook";
import type { CurrentUserDataApiResponse } from "../../../../types/auth.types";

const toUserArray = (res: unknown): CurrentUserDataApiResponse[] => {
  if (Array.isArray(res)) return res;
  if (
    res &&
    typeof res === "object" &&
    "data" in res &&
    Array.isArray(res.data)
  ) {
    return res.data;
  }
  if (res && typeof res === "object") {
    return [res as CurrentUserDataApiResponse];
  }
  return [];
};

const RegisteredCitizensCard = () => {
  const { getCurrentUser } = useAuthActions();
  const [registeredUser, setRegisteredUser] = useState<
    CurrentUserDataApiResponse[]
  >([]);

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((res) => {
        if (active) setRegisteredUser(toUserArray(res));
      })
      .catch((err) => {
        console.error("Failed to fetch registered user:", err);
        if (active) setRegisteredUser([]);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between text-slate-500">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Registered Citizens
        </span>
        <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
          <Users size={18} />
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <span className="text-3xl font-extrabold text-slate-900">
          {registeredUser.length}
        </span>
      </div>
    </div>
  );
};

export default RegisteredCitizensCard;
