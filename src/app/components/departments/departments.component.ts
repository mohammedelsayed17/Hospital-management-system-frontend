import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-departments',
  imports: [CommonModule],
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css'
})
export class DepartmentsComponent implements OnInit ,OnDestroy {
   departments = [
    { name: 'Cardiology', image: '../assets/departments/cardiology.jpg' },
    { name: 'Neurology', image: '../assets/departments/neurology.jpg' },
    { name: 'Pediatrics', image: '../assets/departments/pediatrics.jpg' },
    { name: 'Orthopedics', image: '../assets/departments/orthopedics.jpg' },
    { name: 'Radiology', image: '../assets/departments/radiology.jpg' },
    { name: 'Emergency', image: '../assets/departments/emergency.jpg' },
    { name: 'Urology', image: '../assets/departments/urology.jpg' },
    { name: 'Dermatology', image: '../assets/departments/dermatology.jpg' },
    { name: 'Ophthalmology', image: '../assets/departments/eye.jpg' },
    { name: 'Oncology', image: '../assets/departments/oncology.jpg' }
   
  ];
  constructor(){}

  ngOnDestroy(): void {
   clearInterval(this.interval);
  }

  ngOnInit(): void {
    this.update();
    this.interval=setInterval(()=>{
      this.next();
    },3000)

  }
   startIndex = 0;
  visibleDepartments: any[] = [];
  interval: any;


  update(){
    const endIndex = this.startIndex + 3;

  if (endIndex <= this.departments.length) {
    this.visibleDepartments = this.departments.slice(this.startIndex, endIndex);
  } else {
    const part1 = this.departments.slice(this.startIndex);
    const part2 = this.departments.slice(0, endIndex - this.departments.length);
    this.visibleDepartments = [...part1, ...part2];
  }
  }

 next(){
  this.startIndex=(this.startIndex+1)% this.departments.length
  this.update()
 }
 prev(){
  this.startIndex=(this.startIndex-1 + this.departments.length) % this.departments.length
  this.update()
 }

}
