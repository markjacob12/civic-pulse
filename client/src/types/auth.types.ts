export interface RegisterType {
  fullLegalName: string;
  emailAddress: string;
  mobileNumber: string;
  neighborhoodSector: string;
  password: string;
  confirmPassword?: string;
}

export interface LoginType {
  emailAddress: string;
  password: string;
}

export interface CurrentUserDataApiResponse {
  id?: string;
  full_legal_name: string;
  email_address: string;
  mobile_number: string;
  neighborhood_sector: string;
  role: string;
  created_at?: string;
  updated_at?: string;
}

export interface UpdateProfileType {
  id?: string;
  fullLegalName: string;
  mobileNumber: string;
  neighborhoodSector: string;
}
