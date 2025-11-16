import { AppointmentDto } from "./appointment-dto";
import { MedicalRecordDto } from "./medical-record-dto";

export interface DoctorDashboard {
      todayAppointments: number;
  totalPatients: number;
  upcomingAppointments: AppointmentDto[];
  recentRecords: MedicalRecordDto[];
}
