import axios from "axios";
import api from "../api/axios";
import type {
  RegisterType,
  LoginType,
  UpdateProfileType,
} from "../types/auth.types";

export const registerUser = async (data: RegisterType) => {
  try {
    const { confirmPassword, ...payload } = data;
    const response = await api.post("/auth/register", payload);
    return response.data;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || "Registration Failed");
    }
    throw new Error("An unexpected error occurred during registration");
  }
};

export const loginUser = async (data: LoginType) => {
  try {
    const response = await api.post("/auth/login", data);
    const { token, user } = response.data.data;

    localStorage.setItem("authToken", token);
    localStorage.setItem("user", JSON.stringify(user));

    return { user, token };
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || "Login Failed");
    }
    throw new Error("An unexpected error occurred during login");
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get("/auth");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Unsuccessful fetch current user data",
      );
    }
    throw new Error("An unexpected error occurred during fetching user data");
  }
};

export const updateProfile = async (
  userId: string,
  data: UpdateProfileType,
) => {
  try {
    const response = await api.patch(`/auth/${userId}`, data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Unsuccessful update profile",
      );
    }
    throw new Error("An unexpected error occurred during updating profile");
  }
};
