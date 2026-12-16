export interface EmergencyAlretsType {
  emergencyAlretsTitle: string;
  emergencyType: string;
  severityLevel: string;
  affectedBarngay: string;
  recommendEvacuationCenter: string;
  emergencyDescription: string;
  status?: string;
}

export interface EmergencyAlretApiResponse {
  id: string;
  emergency_alret_title: string;
  emergency_type: string;
  severity_level: string;
  affected_areas: string;
  recommended_evacaution_center: string;
  status: string;
  emergency_description: string;
  created_at: string;
  update_at: string;
}
export interface UpdateEmergencyAlretStatusPayload {
  status: string;
}
