// src/types/express.d.ts
import { Request } from "express";

interface UserPayload {
  id: string;
  full_legal_name: true;
  email_address: true;
  mobile_number: true;
  neighborhood_sector: true;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}
