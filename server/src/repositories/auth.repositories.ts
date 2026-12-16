import { Prisma, PrismaClient } from "@prisma/client";
import type { RegisterDTO } from "../types/auth.types.js";
import type { UpdateProfileDTO } from "../types/auth.types.js";
const prisma = new PrismaClient();

export const authRepositories = {
  async create(data: RegisterDTO) {
    return await prisma.users.create({
      data: {
        full_legal_name: data.fullLegalName,
        email_address: data.emailAddress,
        mobile_number: data.mobileNumber,
        neighborhood_sector: data.neighborhoodSector,
        password_hash: data.password,
      },
    });
  },

  async findByMobile(mobileNumber: string) {
    return await prisma.users.findUnique({
      where: {
        mobile_number: mobileNumber,
      },
    });
  },

  async findByEmail(emailAddress: string) {
    return await prisma.users.findUnique({
      where: {
        email_address: emailAddress,
      },
    });
  },

  async getCurrentUser(userId: string) {
    return await prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        full_legal_name: true,
        email_address: true,
        mobile_number: true,
        neighborhood_sector: true,
        role: true,
        created_at: true,
        updated_at: true,
      },
    });
  },

  async updateProfile(userId: string, data: UpdateProfileDTO) {
    return await prisma.users.update({
      where: {
        id: userId,
      },
      data: {
        full_legal_name: data.fullLegalName,
        mobile_number: data.mobileNumber,
        neighborhood_sector: data.neighborhoodSector,
      },
    });
  },
};
