import { useState } from "react";
import {
  loginUser,
  registerUser,
  updateProfile,
  getCurrentUser as fetchUserApi,
} from "../services/auth.service";
import type {
  RegisterType,
  LoginType,
  UpdateProfileType,
} from "../types/auth.types";

export const useAuthActions = () => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser && savedUser !== "undefined") {
      try {
        return JSON.parse(savedUser);
      } catch (error) {
        console.error("Error parsing user from localStorage", error);
        return null;
      }
    }
    return null;
  });
  const [loading, setLoading] = useState(false);

  const hasRole = (role: string) => {
    return user?.role === role;
  };

  const register = async (data: RegisterType) => {
    setLoading(true);
    try {
      const response = await registerUser(data);
      return response;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const login = async (data: LoginType) => {
    setLoading(true);
    try {
      const response = await loginUser(data);
      setUser(response?.user || null);
      return response;
    } catch (error: any) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async () => {
    setLoading(true);
    try {
      const response = await fetchUserApi();

      const userData = response?.data || response?.user || response;

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      return userData;
    } catch (error) {
      console.error(error);

      setUser(null);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProfiles = async (userId: string, data: UpdateProfileType) => {
    try {
      // Palitan ito ng actual API/service call mo (hal. api.put(...) o profileService.update(...))
      const response = await updateProfile(userId, data);
      return response.data;
    } catch (error) {
      console.error("Failed to update profile:", error);
      throw error;
    }
  };
  return {
    register,
    login,
    loading,
    user,
    hasRole,
    getCurrentUser,
    updateProfiles,
  };
};
