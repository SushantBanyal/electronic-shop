import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Aboutus } from './pages/aboutus/aboutus';
import { Contactus } from './pages/contactus/contactus';
import { Products } from './pages/products/products';
import { Lcd } from './pages/products/lcd/lcd';
import { Refrigerator } from './pages/products/refrigerator/refrigerator';
import { WashingMachine } from './pages/products/washing-machine/washing-machine';
import { Electronics } from './pages/products/electronics/electronics';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: Aboutus },
  { path: 'contact', component: Contactus },
  {
    path: 'products',
    component: Products,
    children: [
      { path: 'lcd', component: Lcd },
      { path: 'refrigerator', component: Refrigerator },
      { path: 'washing-machine', component: WashingMachine },
      { path: 'electronics', component: Electronics },
    ],
  },
  { path: '**', redirectTo: '' }, // fallback to home
];
