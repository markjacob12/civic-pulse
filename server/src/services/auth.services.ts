import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { RegisterDTO } from "../types/auth.types.js";
import type { LoginDTO } from "../types/auth.types.js";
import type { UpdateProfileDTO } from "../types/auth.types.js";
import { authRepositories } from "../repositories/auth.repositories.js";

export const authServices = {
  async register(data: RegisterDTO) {
    try {
      const existingEmail = await authRepositories.findByEmail(
        data.emailAddress,
      );
      if (existingEmail) throw new Error("email_exist");

      const existingMobile = await authRepositories.findByMobile(
        data.mobileNumber,
      );
      if (existingMobile) throw new Error("mobile_exist");

      const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10", 10);
      const hashedPassword = await bcrypt.hash(data.password, saltRounds);

      const newUser = await authRepositories.create({
        ...data,
        password: hashedPassword,
      });

      const { password_hash: _, ...userSafeData } = newUser;
      return userSafeData;
    } catch (error: any) {
      console.error("DETAILED_REGISTER_ERROR:", error);

      if (error.code === "P2002") {
        const target = error.meta?.target;
        if (target?.includes("mobile_number")) {
          throw new Error("mobile_exist");
        }
        if (target?.includes("email_address")) {
          throw new Error("email_exist");
        }
        throw new Error("duplicate_entry");
      }

      throw error;
    }
  },

  async login(data: LoginDTO) {
    const user = await authRepositories.findByEmail(data.emailAddress);
    if (!user) throw new Error("Invalid Credentials");

    const isMatch = await bcrypt.compare(data.password, user.password_hash);
    if (!isMatch) throw new Error("Invalid Credentials");

    const secret = process.env.JWT_SECRET || "supsersecretkey";
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in enviroment variables");
    }
    const token = jwt.sign(
      { id: user.id, email: user.email_address, role: user.role },
      secret,
      {
        expiresIn: "5h",
      },
    );
    const { password_hash, ...userSafeData } = user;
    return { user: userSafeData, token };
  },

  async getCurrentUser(userId: string) {
    try {
      return await authRepositories.getCurrentUser(userId);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async updateProfile(userId: string, data: UpdateProfileDTO) {
    try {
      return await authRepositories.updateProfile(userId, data);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
