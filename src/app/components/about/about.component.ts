import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  teamMembers = [
    {
      name: 'John Sharma',
      role: 'CEO & Founder',
      initials: 'JS',
      bio: 'Leading ShivaExport with 15+ years of international trade experience.'
    },
    {
      name: 'Sarah Patel',
      role: 'Operations Director',
      initials: 'SP',
      bio: 'Ensuring seamless operations and logistics management worldwide.'
    },
    {
      name: 'Michael Kumar',
      role: 'Sales Manager',
      initials: 'MK',
      bio: 'Building strong client relationships and expanding global reach.'
    },
    {
      name: 'Emily Singh',
      role: 'Quality Control Head',
      initials: 'ES',
      bio: 'Maintaining the highest standards of product quality and compliance.'
    }
  ];
}