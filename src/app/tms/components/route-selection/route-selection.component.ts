import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TmsService } from '../../services/tms.service';

@Component({
  selector: 'app-route-selection',
  templateUrl: './route-selection.component.html',
  styleUrls: ['./route-selection.component.css']
})
export class RouteSelectionComponent implements OnInit {
  routeIds: string[] = [];
  selectedRouteId: string = '';
  errorMessage: string | null = null;
  loading: boolean = true;

  constructor(private tmsService: TmsService, private router: Router) {}

  ngOnInit() {
    this.loadRouteList();
  }

  loadRouteList() {
    this.loading = true;
    this.tmsService.getRouteList().subscribe(
      data => {
        console.log('Fetched route list:', data);
        this.routeIds = data;
        this.errorMessage = null;
        this.loading = false;
        if (this.routeIds.length > 0) {
          this.selectedRouteId = this.routeIds[0];
        }
      },
      error => {
        console.error('Error fetching route list:', error);
        this.errorMessage = 'Failed to load route list. Please try again later.';
        this.loading = false;
      }
    );
  }

  getRouteDetails() {
    if (this.selectedRouteId) {
      console.log(this.selectedRouteId);
      this.router.navigate(['homeMainConsole/tms/route-details'], { queryParams: { routeId: this.selectedRouteId } });
    }
  }
}