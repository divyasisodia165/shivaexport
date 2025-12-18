import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

interface ProcessStep {
  title: string;
  description: string;
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']   // ✅ FIX 1
})
export class ServicesComponent {

  services: Service[] = [
    {
      icon: '📦',
      title: 'Service 1: Export Documentation',
      description: 'Complete documentation services ensuring compliance with international trade regulations.',
      features: [
        'Commercial Invoice Preparation',
        'Certificate of Origin',
        'Export Licenses',
        'Customs Documentation',
        'Shipping Documents'
      ]
    },
    {
      icon: '🚢',
      title: 'Service 2: Logistics Management',
      description: 'End-to-end logistics solutions for seamless international shipping and delivery.',
      features: [
        'Freight Forwarding',
        'Customs Clearance',
        'Warehouse Solutions',
        'Shipment Tracking',
        'Insurance Services'
      ]
    },
    {
      icon: '✓',
      title: 'Service 3: Quality Control',
      description: 'Rigorous quality assurance processes ensuring products meet international standards.',
      features: [
        'Pre-shipment Inspection',
        'Quality Testing',
        'Certification Support',
        'Compliance Verification',
        'Product Documentation'
      ]
    }
  ];

  processSteps: ProcessStep[] = [
    {
      title: 'Initial Consultation',
      description: 'We discuss your export requirements, target markets, and product specifications to create a tailored solution.'
    },
    {
      title: 'Documentation & Compliance',
      description: 'Our team handles all necessary paperwork, certifications, and ensures compliance with international regulations.'
    },
    {
      title: 'Quality Assurance',
      description: 'Products undergo thorough quality checks and testing to meet international standards and customer expectations.'
    },
    {
      title: 'Logistics Coordination',
      description: 'We arrange shipping, customs clearance, and handle all logistics to ensure timely delivery to your destination.'
    },
    {
      title: 'Delivery & Support',
      description: 'Track your shipment in real-time and receive ongoing support until successful delivery and beyond.'
    }
  ];

  benefits: Benefit[] = [
    {
      icon: '⚡',
      title: 'Fast Processing',
      description: 'Quick turnaround times with efficient processing systems'
    },
    {
      icon: '🎯',
      title: 'Accuracy',
      description: 'Meticulous attention to detail ensuring error-free documentation'
    },
    {
      icon: '💰',
      title: 'Cost-Effective',
      description: 'Competitive pricing with transparent cost structure'
    },
    {
      icon: '🌍',
      title: 'Global Network',
      description: 'Extensive worldwide network of partners and agents'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock customer support for your peace of mind'
    },
    {
      icon: '🔒',
      title: 'Secure Handling',
      description: 'Safe and secure handling of your products throughout the journey'
    }
  ];

  learnMore(serviceTitle: string) {
    alert(`To learn more about "${serviceTitle}", please contact our team or visit our Contact page.`); // ✅ FIX 2
  }
}
