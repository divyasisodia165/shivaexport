import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  newsletterEmail: string = '';

  onNewsletterSubmit() {
    if (this.newsletterEmail) {
      alert(`Thank you for subscribing with: ${this.newsletterEmail}`);
      this.newsletterEmail = '';
    }
  }
}