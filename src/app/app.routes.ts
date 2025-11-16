import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { LayoutComponent } from './components/layout/layout.component';
import { AuthlayoutComponent } from './components/authlayout/authlayout.component';
import { AdminComponent } from './components/admin/admin.component';
import { PatianComponent } from './components/patian/patian.component';
import { DoctorDashboardComponent } from './components/doctor-dashboard/doctor-dashboard.component';

export const routes: Routes = [
    {path:'Register',component:RegisterComponent},
    {path:'',component:LayoutComponent},
    {path:'login',component:AuthlayoutComponent,children:[
        {path:'',component:LoginComponent}
    ]},
    {path:'admin',component:AdminComponent},
    {path:'patian',component:PatianComponent},
     { path: 'doctor-dashboard', component: DoctorDashboardComponent }

];
