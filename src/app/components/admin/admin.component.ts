import { Component, OnInit } from '@angular/core';
import { AdminDashboardDto } from '../../interface/admin-dashboard-dto';
import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit{
  dashboardData?:AdminDashboardDto
  isLoading=true
constructor(private dashboardService:AdminDashboardService){}

  ngOnInit(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading dashboard data:', err);
        this.isLoading = false;
      }
    });
  }

}
