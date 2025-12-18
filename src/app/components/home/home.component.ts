import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  featuredProducts = [
    {
      name: 'Product 1',
      description: 'High-quality export product with international certifications and competitive pricing.'
    },
    {
      name: 'Product 2',
      description: 'Premium grade product meeting global standards for quality and reliability.'
    },
    {
      name: 'Product 3',
      description: 'Specialized export product designed for international market requirements.'
    }
  ];
}