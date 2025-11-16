import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services = [
  {
    icon: '🩺',
    title: 'General Checkup',
    description: 'Comprehensive health checkups for early diagnosis and prevention.'
  },
  {
    icon: '⚕️',
    title: 'Emergency Care',
    description: '24/7 emergency support with highly skilled doctors and nurses.'
  },
  {
    icon: '🧠',
    title: 'Neurology',
    description: 'Advanced neurological diagnosis and treatments using modern tools.'
  },
  {
    icon: '💓',
    title: 'Cardiology',
    description: 'Heart care and advanced cardiac treatments by expert cardiologists.'
  },
  {
    icon: '🩸',
    title: 'Pathology',
    description: 'Accurate and fast laboratory diagnostics for all medical needs.'
  },
  {
    icon: '👁️',
    title: 'Eye Care',
    description: 'Comprehensive eye exams, laser correction, and surgery.'
  }
];
}
