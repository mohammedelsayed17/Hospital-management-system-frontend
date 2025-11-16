import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { AdminDashboardDto } from '../interface/admin-dashboard-dto';

@Injectable({
  providedIn: 'root'
})
export class AdminDashboardService {

  constructor(private http:HttpClient) { }
  getDashboardData():Observable<AdminDashboardDto>{
    return this.http.get<AdminDashboardDto>(`${environment.baseUrl}/api/Admin/dashboard`)

  }
}
