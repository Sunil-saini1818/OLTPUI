import { Component } from '@angular/core';
import { MaintainanceDisplayService } from '../../services/MaintainanceDisplay/maintainance-display.service';
;

@Component({
  selector: 'app-maintainance-display',
  templateUrl: './maintainance-display.component.html',
  styleUrls: ['./maintainance-display.component.css']
})
export class MaintainanceDisplayComponent {
  regnNo = '';
  couponNo: number | null = null;
  serviceDate = '';
  kms!: number;
  servicingCode = '';
  collegeId = '';

  result: any;
  errorMessage: string = '';
  showResult = false;

  constructor(private maintainanceDisplayService: MaintainanceDisplayService) {}

  onSubmit(): void {
    if (!this.regnNo || !this.serviceDate || !this.kms || !this.servicingCode) {
      this.errorMessage = 'Please fill all required fields';
      this.showResult = false;
      return;
    }

    const payload = {
      regnNo: this.regnNo,
      couponNo: this.couponNo || null,
      serviceDate: this.serviceDate,
      kms: this.kms,
      servicingCode: this.servicingCode,
      collegeId: this.collegeId || null
    };

    this.maintainanceDisplayService.getVehicleDetails(payload).subscribe({
      next: (data) => {
        this.result = data;
        this.showResult = true;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Error fetching details. Please try again.';
        this.showResult = false;
      }
    });
  }
}
