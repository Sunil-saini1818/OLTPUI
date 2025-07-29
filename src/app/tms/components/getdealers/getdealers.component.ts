import { Component } from '@angular/core';
import { GetdealersService } from '../../services/getdealers/getdealers.service'; // adjust path if needed

interface VehicleDealer {
  dealerId: string;
  dealerName: string;
  address: string;
  dealerContactNo: string;
  collegeId: string;
}

@Component({
  selector: 'app-getdealers',
  templateUrl: './getdealers.component.html',
  styleUrls: ['./getdealers.component.css']
})
export class GetdealersComponent {
  collegeId: string = '';
  dealers: VehicleDealer[] = [];
  error: string = '';

  constructor(private dealerService: GetdealersService) {}

  fetchDealers() {
    if (!this.collegeId.trim()) {
      this.error = 'College ID is required';
      this.dealers = [];
      return;
    }
    this.error = '';
    this.dealerService.getDealers(this.collegeId).subscribe({
      next: (data) => {
        this.dealers = data;
      },
      error: (err) => {
        this.error = 'Failed to load dealers: ' + err.message;
        this.dealers = [];
      }
    });
  }
}
