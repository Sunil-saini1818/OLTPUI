import { Component } from '@angular/core';
import { VehicleFeeVerificationService } from '../../services/VehicleFeeVerification/vehicle-fee-verification.service';

@Component({
  selector: 'app-vehicle-fee-verification',
  templateUrl: './vehicle-fee-verification.component.html',
  styleUrls: ['./vehicle-fee-verification.component.css']
})
export class VehicleFeeVerificationComponent {
  regNo: string = '';
  stopCode: string = '';
  session: string = '';
  collegeId: string = '';

  message: string = '';
  vehicleData: any = null;

  constructor(private vehicleFeeService: VehicleFeeVerificationService) {}

  verifyVehicleFee(): void {
    if (!this.regNo || !this.stopCode || !this.session || !this.collegeId) {
      this.message = 'Please fill in all required fields.';
      this.vehicleData = null;
      return;
    }

    this.vehicleFeeService.getVehicleFee(this.regNo, this.collegeId, this.session, this.stopCode)
      .subscribe({
        next: (data) => {
          if (data && Object.keys(data).length > 0) {
            this.vehicleData = data;
            this.message = 'Vehicle fee record found.';
          } else {
            this.vehicleData = null;
            this.message = 'Vehicle record does not exist.';
          }
        },
        error: (err) => {
          this.vehicleData = null;
          if (err.status === 404) {
            this.message = 'Vehicle record not found.';
          } else {
            this.message = 'Something went wrong. Please try again.';
          }
        }
      });
  }
}
