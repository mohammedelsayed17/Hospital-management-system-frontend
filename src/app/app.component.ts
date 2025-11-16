import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { appConfig } from './app.config';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SliderComponent } from "./components/slider/slider.component";
import { DepartmentsComponent } from "./components/departments/departments.component";
import { ServicesComponent } from "./components/services/services.component";
import { FooterComponent } from "./components/footer/footer.component";
import { AboutComponent } from "./components/about/about.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, SliderComponent, DepartmentsComponent, ServicesComponent, FooterComponent, AboutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Hospital';
}
