export interface RegisterDTO {
  fullLegalName: string;
  emailAddress: string;
  mobileNumber: string;
  neighborhoodSector: string;
  password: string;
}

export interface LoginDTO {
  emailAddress: string;
  password: string;
}

export interface UpdateProfileDTO {
  fullLegalName: string;
  mobileNumber: string;
  neighborhoodSector: string;
}
