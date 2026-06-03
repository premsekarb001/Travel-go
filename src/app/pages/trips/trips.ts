import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripService } from '../../services/trip';

@Component({
  selector: 'app-trips',
  imports: [FormsModule],
  templateUrl: './trips.html',
  styleUrl: './trips.css'
})
export class Trips implements OnInit {

  trips: any[] = [];
  filteredTrips: any[] = [];
  searchText = '';

  constructor(
    private tripService: TripService,
    private router: Router
  ) {}

  ngOnInit() {
    this.trips = this.tripService.getTrips();
    this.filteredTrips = this.trips;
  }

  searchTrips() {
    this.filteredTrips = this.trips.filter(trip =>
      trip.place.toLowerCase().includes(
        this.searchText.toLowerCase()
      )
    );
  }

  viewDetails(id: number) {
    this.router.navigate(['/trip', id]);
  }
}