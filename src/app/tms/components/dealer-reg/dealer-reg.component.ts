import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { DealerRegService, VehicleDealer } from '../../services/DealerReg/dealer-reg.service';

@Component({
  selector: 'app-dealer-reg',
  templateUrl: './dealer-reg.component.html',
  styleUrls: ['./dealer-reg.component.css'],
})
export class DealerRegComponent implements OnInit {
  dealerForm!: FormGroup;
  serverResponse = '';
  errorMsg = '';

  constructor(private fb: FormBuilder, private dealerService: DealerRegService) {}

  ngOnInit(): void {
    this.dealerForm = this.fb.group({
      dealerId: ['', Validators.required],
      collegeId: ['', Validators.required],
      dealerName: ['', Validators.required],
      address: ['', Validators.required],
      dealerContactNo: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    });
  }

  onSubmit(): void {
    if (this.dealerForm.valid) {
      const dealerData: VehicleDealer = this.dealerForm.value;

      this.dealerService.saveDealerInfo(dealerData).subscribe({
        next: (res) => {
          this.serverResponse = res;
          this.errorMsg = '';
          this.dealerForm.reset();
        },
        error: (err) => {
          this.serverResponse = '';
          if (err.status === 409) {
            // Assuming 409 Conflict is returned if Dealer Id already exists
            this.errorMsg = 'The Dealer Id already exists. Please use a different one.';
          } else if (err.status === 400) {
            // Validation error from backend
            this.errorMsg = 'Invalid information provided. Please check your input.';
          } else {
            this.errorMsg = 'An unexpected error occurred: ' + (err.message || err.statusText);
          }
          console.error('Error saving dealer info:', err);
        },
      });
    } else {
      this.errorMsg = 'Please fill all required fields correctly before submitting.';
      this.dealerForm.markAllAsTouched();
    }
  }

  onReset(): void {
    this.dealerForm.reset();
    this.serverResponse = '';
    this.errorMsg = '';
  }
}
