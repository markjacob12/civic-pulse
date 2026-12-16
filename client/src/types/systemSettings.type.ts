export interface SystemSettingsType {
  communityJurisdictionName: string;
  officialMunicipalEmail: string;
  physicalCommandCenterAddress: string;
  disasterOfficePhone: string;
  bureauofFireProtection: string;
  ambulanceAndTraumaEMSPhone: string;
  policePrecinctDeskPhone: string;
}

export interface SystemSettingsApiResponse {
  id: string;
  community_jurisdiction_name: string;
  official_municipal_email: string;
  physical_command_center_address: string;
  disaster_office_phone: string;
  bureau_of_fire_protection_phone: string;
  ambulance_trauma_ems_phone: string;
  police_precinct_desk_phone: string;
  created_at: string;
  updated_at: string;
}
