import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-aboutus',
    standalone: true,
  imports: [CommonModule],
  templateUrl: './aboutus.html',
  styleUrl: './aboutus.css'
})
export class Aboutus {

  companyName: string = 'Banyal Enterprices';
  yearFounded: number = 2001;
  mission: string = 'To deliver trusted, affordable, and high-quality electronics worldwide.';
}
