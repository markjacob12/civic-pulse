export interface EvacuationCenterType {
  evacuationCenterName: string;
  barngay: string;
  centerType: string;
  completeAddress: string;
  latitude: string;
  longitude: string;
  maxinumCapacity: string;
  currentOccupancy: string;
  operationStatus: string;
  contactPerson: string;
  emergencyContactNumber: string;
}

export interface EvacuationCenterApiResponse {
  id?: string;
  evacution_ceneter_name: string;
  barngay: string;
  center_type: string;
  complete_address: string;
  latitude: string;
  longitude: string;
  maxinum_capacity: number;
  current_occupancy: number;
  operation_status: string;
  contact_person: string;
  emergency_contact_number: string;
}
