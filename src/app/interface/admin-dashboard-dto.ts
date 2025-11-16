import { AppointmentDto } from "./appointment-dto";
import { PatientDto } from "./patient-dto";

export interface AdminDashboardDto {
     totalDoctors: number;
  totalPatients: number;
  totalDepartments: number;
  todayAppointments: number;
  recentPatients: PatientDto[];
  recentAppointments: AppointmentDto[];
}
