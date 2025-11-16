import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-slider',
  imports: [CommonModule],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css'
})
export class SliderComponent implements OnInit,OnDestroy {
  slides :any[]
   currentSlide = 0;
  intervalId: any;

  constructor(){
    this.slides=[
       {
      image: '../assets/technology.jpg',
      title: 'Welcome to Our Hospital',
      text: 'Providing top medical care with modern technology.',
      buttonText: 'Learn More'
    },
    {
      image: '../assets/team.jpg',
      title: 'Expert Doctors',
      text: 'Our team of specialists ensures your health and safety.',
      buttonText: 'Meet Team'
    },
    {
      image: '../assets/emergency.jpg',
      title: '24/7 Emergency Service',
      text: 'We are always here to help you in any emergency.',
      buttonText: 'Contact Us'
    }
    ]
  }
  ngOnDestroy(): void {
      clearInterval(this.intervalId);
  }
  ngOnInit(): void {
 
    this.startAutoSlide()
  }
  startAutoSlide(){
    this.intervalId=setInterval(() => {
      this.nextSlid()
    }, 5000);
  }
  nextSlid(){
    this.currentSlide=(this.currentSlide + 1) % this.slides.length
    clearInterval(this.intervalId);
    this.startAutoSlide()
  }
  prevslid(){
      this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
      clearInterval(this.intervalId);
      this.startAutoSlide()
  }

}
