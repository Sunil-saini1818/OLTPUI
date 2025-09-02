import { Component, OnInit } from '@angular/core';
import { TmsService } from '../../services/tms.service';

@Component({
  selector: 'app-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.css']
})
export class VehicleListComponent implements OnInit {
  vehicles: any[] = [];
  selectedRegnNo: string = '';
  selectedVehicle: any | null = null;
  errorMessage: string | null = null;
  loading: boolean = true;

  constructor(private tmsService: TmsService) {}

  ngOnInit() {
    this.loadVehicleList();
  }

  loadVehicleList() {
    this.loading = true;
    this.tmsService.getVehicleList().subscribe(
      data => {
        console.log('Fetched vehicle list:', data);
        this.vehicles = data;
        this.errorMessage = null;
        this.loading = false;
        if (this.vehicles.length > 0) {
          this.selectedRegnNo = this.vehicles[0].regnNo;
          this.onSelectVehicle();
        }
      },
      error => {
        console.error('Error fetching vehicle list:', error);
        this.errorMessage = 'Failed to load vehicle list. Please try again later.';
        this.loading = false;
      }
    );
  }

  onSelectVehicle() {
    this.selectedVehicle = this.vehicles.find(
      vehicle => vehicle.regnNo === this.selectedRegnNo
    ) || null;
    console.log('Selected vehicle:', this.selectedVehicle);
  }
}