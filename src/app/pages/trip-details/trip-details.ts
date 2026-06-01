import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TripService } from '../../services/trip';

@Component({
  selector: 'app-trip-details',
  imports: [],
  templateUrl: './trip-details.html',
  styleUrl: './trip-details.css'
})
export class TripDetails implements OnInit {

  trip: any;

  constructor(
    private route: ActivatedRoute,
    private tripService: TripService
  ) {}

  ngOnInit() {

    const id =
      Number(this.route.snapshot.paramMap.get('id'));

    this.trip =
      this.tripService.getTripById(id);

  }

}