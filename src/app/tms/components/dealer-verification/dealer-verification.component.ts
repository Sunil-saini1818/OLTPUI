import { Component, OnInit } from '@angular/core';
import { DealerVerificationService, VehicleDealer } from '../../services/delearVerification/dealer-verification.service';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-dealer-verification',
  templateUrl: './dealer-verification.component.html',
  styleUrls: ['./dealer-verification.component.css'],
})
export class DealerVerificationComponent implements OnInit {
  collegeId = 'LL0g01'; // example college id, you can make it dynamic
  dealers: VehicleDealer[] = [];
  selectedDealerId = new FormControl('', Validators.required);
  dealerDetails?: VehicleDealer;
  errorMsg = '';

  constructor(private dealerService: DealerVerificationService) {}

  ngOnInit(): void {
    console.log('ngOnInit called');
    this.loadDealers();
  }

  loadDealers(): void {
    console.log('Calling getDealers...');
    this.dealerService.getDealers(this.collegeId).subscribe({
      next: (data) => {
        console.log('Dealers loaded:', data); // <-- Check browser console if dealers arrive
        this.dealers = data;
      },
      error: (err) => {
        this.errorMsg = 'Failed to load dealers: ' + err.message;
        console.error('Error loading dealers:', err);
      },
    });
  }

  getDealerDetails(): void {
    if (!this.selectedDealerId.value) {
      this.errorMsg = 'Please select a dealer';
      this.dealerDetails = undefined;
      return;
    }
    this.errorMsg = '';
    this.dealerDetails = undefined; // Clear previous details

    this.dealerService.verifyDealer(this.selectedDealerId.value).subscribe({
      next: (data) => {
        if (!data) {
          this.errorMsg = 'Dealer not found with this ID.';
          this.dealerDetails = undefined;
        } else {
          this.dealerDetails = data;
        }
      },
      error: (err) => {
        this.errorMsg = 'Failed to fetch dealer details: ' + err.message;
        this.dealerDetails = undefined;
      },
    });
  }
}
