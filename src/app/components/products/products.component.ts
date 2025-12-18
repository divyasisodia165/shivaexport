import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  selectedCategory: string = 'all';
  
  products: Product[] = [
    {
      id: 1,
      name: 'Product 1',
      category: 'Category 1',
      description: 'High-quality export product meeting international standards. Perfect for global markets with competitive pricing.',
      features: ['Premium Quality', 'International Certification', 'Fast Delivery', 'Bulk Orders Available']
    },
    {
      id: 2,
      name: 'Product 2',
      category: 'Category 1',
      description: 'Reliable export solution with proven track record. Trusted by clients worldwide for consistency.',
      features: ['Quality Assurance', 'Competitive Pricing', 'Custom Packaging', 'Global Shipping']
    },
    {
      id: 3,
      name: 'Product 3',
      category: 'Category 2',
      description: 'Premium grade product designed for international markets. Exceeds quality expectations every time.',
      features: ['Top Grade Material', 'Eco-Friendly', 'Long Shelf Life', 'Export Ready']
    },
    {
      id: 4,
      name: 'Product 4',
      category: 'Category 2',
      description: 'Specialized export product with unique features. Ideal for discerning international buyers.',
      features: ['Unique Features', 'Certified Quality', 'Flexible MOQ', 'Technical Support']
    },
    {
      id: 5,
      name: 'Product 5',
      category: 'Category 1',
      description: 'Industry-leading product with exceptional quality standards. Your trusted choice for exports.',
      features: ['Industry Leading', 'ISO Certified', 'Timely Delivery', 'Customer Support']
    },
    {
      id: 6,
      name: 'Product 6',
      category: 'Category 2',
      description: 'Cost-effective export solution without compromising quality. Perfect for volume orders.',
      features: ['Cost Effective', 'Volume Discounts', 'Quality Tested', 'Worldwide Shipping']
    }
  ];

  filteredProducts: Product[] = [...this.products];

  filterProducts(category: string) {
    this.selectedCategory = category;
    if (category === 'all') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(p => p.category === category);
    }
  }

  requestQuote(productName: string) {
    alert(`Quote request submitted for ${productName}. Our team will contact you soon!`);
  }
}