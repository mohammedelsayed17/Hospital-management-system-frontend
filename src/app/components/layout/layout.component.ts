import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { NavbarComponent } from "../navbar/navbar.component";
import { SliderComponent } from "../slider/slider.component";
import { AboutComponent } from "../about/about.component";
import { DepartmentsComponent } from "../departments/departments.component";
import { ServicesComponent } from "../services/services.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, NavbarComponent, SliderComponent, AboutComponent, DepartmentsComponent, ServicesComponent, FooterComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

}
