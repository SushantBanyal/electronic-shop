import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnDestroy {
  // --- Product List ---
  products = [
    { id: 8, name: 'Electronic Accerises', price: 2499, image: 'assets/electronic.png', description: 'High-speed ceiling fan with noiseless operation and elegant design.' },
    { id: 9, name: 'Electronics', price: 2499, image: 'assets/About.png', description: 'High-speed ceiling fan with noiseless operation and elegant design.' },
    { id: 1, name: 'Whirlpool Refrigerator', price: 29999, image: 'assets/whirlpool.jpg', description: 'Spacious double-door fridge with energy efficiency and fast cooling.' },
    { id: 2, name: 'Whirlpool Refrigerator (Silver)', price: 32499, image: 'assets/whirlpool1.jpg', description: 'Modern design refrigerator with smart cooling technology and large storage.' },
    { id: 3, name: 'Washing Machine', price: 22999, image: 'assets/washing machine.png', description: 'Fully automatic washing machine with advanced cleaning features.' },
    { id: 4, name: 'Washing Machine Pro', price: 25999, image: 'assets/washing machine1.png', description: 'High-capacity washing machine with quick wash and eco mode.' },
    { id: 5, name: 'LED TV 42-inch', price: 21999, image: 'assets/lcd.jpeg', description: 'Full HD smart LED TV with vibrant colors and built-in apps.' },
    { id: 6, name: 'LED TV 55-inch', price: 39999, image: 'assets/lcd1.jpeg', description: 'Ultra HD 4K Smart TV with cinematic sound and crystal-clear visuals.' },
    { id: 7, name: 'Room Heater', price: 4999, image: 'assets/heater.jpeg', description: 'Compact energy-efficient room heater with overheat protection.' },
    { id: 8, name: 'Ceiling Fan', price: 2499, image: 'assets/fan.jpg', description: 'High-speed ceiling fan with noiseless operation and elegant design.' }
  ];

  selectedProduct: any = null;

  // --- Modal Image Carousel ---
  modalImages: string[] = [];
  currentIndex: number = 0;
  private interval: any;

  openModal(product: any) {
    this.selectedProduct = product;

    // set product images (for demo just 3 variations)
    this.modalImages = [
      product.image,
      'assets/banner1.jpg',
      'assets/banner2.jpg'
    ];
    this.currentIndex = 0;
    this.startCarousel();
  }

  closeModal() {
    this.selectedProduct = null;
    this.stopCarousel();
  }

  // carousel only runs in modal
  startCarousel() {
    this.interval = setInterval(() => {
      this.nextImage();
    }, 2500);
  }

  stopCarousel() {
    if (this.interval) clearInterval(this.interval);
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.modalImages.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.modalImages.length) %
      this.modalImages.length;
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }
}
