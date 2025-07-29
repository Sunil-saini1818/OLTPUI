import { Component } from '@angular/core';
import { RouteDetailService } from '../../services/RouteDetail/route-detail.service';

@Component({
  selector: 'app-route-detail',
  templateUrl: './route-detail.component.html',
  styleUrls: ['./route-detail.component.css']
})
export class RouteDetailComponent {
  routeId: string = '';
  displayedColumns: string[] = ['id', 'routeId', 'stops', 'collegeId', 'distance', 'estimatedtime', 'session'];
  routeDetails: any[] = [];
  isDataShown = false;
  isError = false;
  message = '';

  constructor(private routeService: RouteDetailService) {}

  onSubmit() {
    if (!this.routeId) {
      this.isError = true;
      this.isDataShown = false;
      this.message = 'Please enter a route ID.';
      return;
    }

    this.routeService.getRouteDetails(this.routeId).subscribe({
      next: (response) => {
        if (response && response.length > 0) {
          this.routeDetails = response;
          this.isDataShown = true;
          this.isError = false;
        } else {
          this.isError = true;
          this.message = 'No data found for this route ID.';
        }
      },
      error: () => {
        this.isError = true;
        this.message = 'Error fetching data.';
      }
    });
  }

  onReset() {
    this.routeId = '';
    this.routeDetails = [];
    this.isDataShown = false;
    this.isError = false;
    this.message = '';
  }
}
