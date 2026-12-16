export interface EmergencyAlretDTO {
  evacuationCenterId?: string | null;
  emergencyAlretsTitle: string;
  emergencyType: string;
  severityLevel: string;
  affectedBarngay: string;
  status?: string;
  recommendEvacuationCenter: string;
  emergencyDescription: string;
}
