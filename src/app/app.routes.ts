import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Trips } from './pages/trips/trips';
import { Booking } from './pages/booking/booking';
import { Contact } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { TripDetails } from './pages/trip-details/trip-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'trips', component: Trips },
  { path: 'booking', component: Booking },
  { path: 'contact', component: Contact },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'trip/:id', component: TripDetails }
];