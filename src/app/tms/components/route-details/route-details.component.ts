import { Component, OnInit } from '@angular/core';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/homeServices/auth/auth.service';
import { UserSession } from 'src/app/homeInterfaces/userSession';

interface VehicleRouteDetail {
  vehicleRouteId: string;
  routeId: string;
  collegeId: string;
  seesion: string; // Note: Backend typo for 'session'
}

interface RouteDetails {
  routeId: string;
  stops: string;
  collegeId: string;
  distance: string;
  estimatedtime: string | null;
  number_of_students: string;
  number_of_faculties: string;
  session: string;
  vehicleroutedetail: VehicleRouteDetail[];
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
  session: UserSession | null = null;
  selectedRouteId: string = '';
  constructor(
    private authService: AuthService,
    private tmsService: TmsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.session = this.authService.getUserSession();
    this.route.queryParams.subscribe(params => {
      const routeId = params['routeId'];
      console.log('Received routeId:', routeId);
      this.selectedRouteId=routeId;
      if (routeId) {
        if (!this.session?.cuid?.collegeId) {
          this.errorMessage = 'No college ID available in session.';
          this.loading = false;
          return;
        }
        this.loadRouteDetails(routeId, String(this.session.cuid.collegeId));
      } else {
        this.errorMessage = 'No route ID provided.';
        this.loading = false;
      }
    });
  }

  loadRouteDetails(routeId: string, collegeId: string) {
    this.loading = true;
    this.tmsService.getRouteDetails(routeId, collegeId).subscribe(
      (data: RouteDetails) => {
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
    this.router.navigate(['homeMainConsole/tms/bus-member-on-stops'],{ queryParams: { routeId: this.selectedRouteId } });
  }

  gotoStudentsOnRoute() {
    this.router.navigate(['homeMainConsole/tms/students-on-route'],{ queryParams: { routeId: this.selectedRouteId } });
  }

  gotoFacultiesOnRoute() {
    this.router.navigate(['homeMainConsole/tms/faculties-on-route'],{ queryParams: { routeId: this.selectedRouteId } });
  }

  gotoOtherInquiry() {
    this.router.navigate(['homeMainConsole/tms/tms-detail']);
  }

  gotoHomePage() {
    this.router.navigate(['/']);
  }
}