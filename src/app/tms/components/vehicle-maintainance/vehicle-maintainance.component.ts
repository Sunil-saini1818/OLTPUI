import { Component, OnInit } from '@angular/core';
import { VehicleMaintainanceService } from '../../services/VehicleMaintainance/vehicle-maintainance.service';

@Component({
  selector: 'app-vehicle-maintainance',
  templateUrl: './vehicle-maintainance.component.html',
  styleUrls: ['./vehicle-maintainance.component.css']
})
export class VehicleMaintainanceComponent implements OnInit {
  vehicles: any[] = [];
  errorMessage: string = '';
  isLoading = false;

  constructor(private maintainanceService: VehicleMaintainanceService) {}

  ngOnInit(): void {
    this.fetchVehicles();
  }

  fetchVehicles(): void {
    this.isLoading = true;
    this.maintainanceService.getAllVehicles().subscribe({
      next: (data: any[]) => {
        this.vehicles = data;
        this.isLoading = false;
        this.errorMessage = '';
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 409) {
          this.errorMessage = 'This Maintenance ID already exists.';
        } else if (err.status === 400) {
          this.errorMessage = 'Information provided is not valid.';
        } else {
          this.errorMessage = 'Failed to fetch vehicle data.';
        }
      }
    });
  }
}
