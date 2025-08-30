import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {
  constructor(private router: Router) {}

  navigateTo(path: string) {
    // Navigate relative to /products
    this.router.navigate([`/products/${path}`]);
  }
}
