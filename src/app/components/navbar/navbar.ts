import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  menuOpen: boolean = false;
  openDropdown: boolean = false; 
  searchQuery: string = '';

  constructor(private router: Router) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleDropdown(event: Event): void {
    event.preventDefault();
    this.openDropdown = !this.openDropdown;
  }

  closeMenu(): void {
    this.menuOpen = false;
    this.openDropdown = false;
  }

  onSearch(): void {
    const query = this.searchQuery.toLowerCase().trim();

    if (!query) {
      alert('Please enter a product to search!');
      return;
    }

    if (query.includes('lcd')) {
      this.router.navigate(['/lcd']);
    } else if (query.includes('refrigerator')) {
      this.router.navigate(['/refrigerator']);
    } else if (query.includes('washing')) {
      this.router.navigate(['/washing-machine']);
    } else if (query.includes('electronic') || query.includes('fan') || query.includes('light')) {
      this.router.navigate(['/electronics']);
    } else {
      alert('No product found!');
    }

    this.searchQuery = '';
    this.closeMenu();
  }
}
