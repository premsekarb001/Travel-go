import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TripService {

  private trips = [
    {
      id: 1,
      place: 'Goa',
      price: 12000,
      duration: '3 Days',
      description: 'Enjoy beaches, nightlife and water sports.'
    },
    {
      id: 2,
      place: 'Kerala',
      price: 15000,
      duration: '5 Days',
      description: 'Explore backwaters and beautiful hill stations.'
    },
    {
      id: 3,
      place: 'Ooty',
      price: 8000,
      duration: '2 Days',
      description: 'Relax in the queen of hill stations.'
    }
  ];

  getTrips() {
    return this.trips;
  }

  getTripById(id: number) {
    return this.trips.find(trip => trip.id === id);
  }
}