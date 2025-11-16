import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { DoctorDashboard } from '../interface/doctor-dashboard';
import { CreateMedicalRecordDto } from '../interface/create-medical-record-dto';

@Injectable({
  providedIn: 'root'
})
export class DoctorDashboardService {

  constructor(private http:HttpClient) { }
  getDashbord():Observable<DoctorDashboard>{
    return this.http.get<DoctorDashboard>(`${environment.baseUrl}/api/DoctorDashboard/dashboard`)
  }
   addMedicalRecord(record:CreateMedicalRecordDto): Observable<any> {
    return this.http.post(`${environment.baseUrl}/api/DoctorDashboard/add-medical-record`, record);
  }
}
