import { Component, OnInit } from '@angular/core';
import { DoctorDashboardService } from '../../services/doctor-dashboard.service';
import { DoctorDashboard } from '../../interface/doctor-dashboard';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-dashboard',
  imports: [CommonModule],
  templateUrl: './doctor-dashboard.component.html',
  styleUrl: './doctor-dashboard.component.css'
})
export class DoctorDashboardComponent implements OnInit {
  dashboardData!:DoctorDashboard
  isloading=true;
    errorMessage = '';
  constructor(private dashboardService:DoctorDashboardService){}
  ngOnInit(): void {
    this.loading();
  }
  loading(){
    this.dashboardService.getDashbord().subscribe({
      next:(res)=>{
        this.dashboardData=res;
        this.isloading=false;

      },
      error:(err)=>{
        this.errorMessage=err.error?.message|| 'Error loading dashboard';
        this.isloading=false; 

      }
    })
  }

}
