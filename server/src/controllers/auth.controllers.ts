import type { Request, Response } from "express";
import zod, { success, z } from "zod";
import { authServices } from "../services/auth.services.js";
import type { UpdateProfileDTO } from "../types/auth.types.js";

const registerSchema = zod.object({
  fullLegalName: z
    .string()
    .trim()
    .toLowerCase()
    .min(8, "Full Legal Name must be at least 8 chracters long"),
  emailAddress: z.string().trim().email("Invalid email format").toLowerCase(),
  mobileNumber: z.string(),
  neighborhoodSector: z
    .string()
    .trim()
    .toLowerCase()
    .min(4, "Must be at least 4 chracters long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 chracters long")
    .regex(/[A-Z]/, "Must contain upercase")
    .regex(/[0-9]/, "Must contain number"),
});

const loginSchema = zod.object({
  emailAddress: z.string().trim().email("Invalid email format").toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 chracters long")
    .regex(/[A-Z]/, "Must contain upercase")
    .regex(/[0-9]/, "Must contain number"),
});
export const authControllers = {
  async register(req: Request, res: Response) {
    const validation = registerSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        message: "Validation Error",
        errors: validation.error.issues.map((issues) => ({
          field: issues.path[0],
          message: issues.message,
        })),
      });
    }
    try {
      const userSafeData = await authServices.register(validation.data);
      return res.status(201).json({
        success: true,
        message: "Registration successful",
        data: userSafeData,
      });
    } catch (error: any) {
      if (error.message === "email_exist" || error.message === "user_exisit") {
        return res.status(409).json({
          success: false,
          message: "Email address is already registered",
        });
      }

      if (
        error.message === "mobile_exist" ||
        error.message === "duplicate_entry"
      ) {
        return res.status(409).json({
          success: false,
          message: "Mobile number is already registered",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
    }
  },

  async login(req: Request, res: Response) {
    const validation = loginSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        message: "Validation Error",
        error: validation.error.issues.map((issues) => ({
          field: issues.path[0],
          message: issues.message,
        })),
      });
    }
    const { emailAddress, password } = validation.data;
    try {
      const user = await authServices.login({ emailAddress, password });
      return res
        .status(200)
        .json({ success: true, message: "Login successful", data: user });
    } catch (error: any) {
      if (error.message === "Invalid Credentials") {
        return res.status(401).json({
          success: false,
          message: "Invalid email address and password",
        });
      } else {
        return res
          .status(500)
          .json({ success: false, message: "Internal server error" });
      }
    }
  },

  async getCurrentUser(req: Request, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId)
        return res
          .status(401)
          .json({ success: false, message: "Unauthorized: No user found" });

      const user = await authServices.getCurrentUser(userId);
      return res.status(200).json({
        success: true,
        message: "Successful fetch user data",
        data: user,
      });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, message: "Unsuccessful fetch user data" });
    }
  },

  async updateProfile(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const validAuthId = Array.isArray(userId) ? userId[0] : userId;

      if (!validAuthId) {
        return res
          .status(400)
          .json({ success: false, message: "Auth Id is required" });
      }

      const data: UpdateProfileDTO = req.body;
      const newUpdateProfile = await authServices.updateProfile(
        validAuthId,
        data,
      );
      return res.status(200).json({
        success: true,
        message: "Successfully update profile",
        data: newUpdateProfile,
      });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, message: "Unsuccessfully update profile" });
    }
  },
};
