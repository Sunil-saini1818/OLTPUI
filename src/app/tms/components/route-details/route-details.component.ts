import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TmsService } from '../../services/tms.service';

interface RouteDetails {
  routeId: string;
  distance: number | null;
  estimatedtime: string | null;
  stop: string | null;
  number_of_students: number | null;
  number_of_faculties: number | null;
  vehicleroutedetail: { regnNo: string }[];
}

@Component({
  selector: 'app-route-details',
  templateUrl: './route-details.component.html',
  styleUrls: ['./route-details.component.css']
})
export class RouteDetailsComponent implements OnInit {
  routeDetails: RouteDetails | null = null;
  errorMessage: string | null = null;
  loading: boolean = true;

  constructor(
    private tmsService: TmsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const routeId = params['routeId'];
      if (routeId) {
        this.loadRouteDetails(routeId);
      } else {
        this.errorMessage = 'No route ID provided.';
        this.loading = false;
      }
    });
  }

  loadRouteDetails(routeId: string) {
    this.loading = true;
    this.tmsService.getRouteDetails(routeId).subscribe(
      data => {
        console.log('Fetched route details:', data);
        this.routeDetails = data;
        this.errorMessage = null;
        this.loading = false;
      },
      error => {
        console.error('Error fetching route details:', error);
        this.errorMessage = 'Failed to load route details. Please try again later.';
        this.loading = false;
      }
    );
  }

  gotoStopWiseDetails() {
    this.router.navigate(['/bus-member-on-stops']);
  }

  gotoStudentsOnRoute() {
    this.router.navigate(['/students-on-route']);
  }

  gotoFacultiesOnRoute() {
    this.router.navigate(['/faculties-on-route']);
  }

  gotoOtherInquiry() {
    this.router.navigate(['/other-inquiry']);
  }

  gotoHomePage() {
    this.router.navigate(['/']);
  }
}