import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthVehicleEntryService } from 'src/app/sms/services/auth-vehicle-entryexit.service';

@Component({
  selector: 'app-auth-vehicle-entry',
  templateUrl: './auth-vehicle-entry.component.html',
  styleUrls: ['./auth-vehicle-entry.component.css']
})
export class AuthVehicleEntryComponent {
  entryForm: FormGroup;
  responseMessage: string = '';
  responseColor = 'green';
  postedData: any = null; 

  constructor(
    private fb: FormBuilder,
    private authVehicleEntryService: AuthVehicleEntryService
  ) {
    // Initialize form
    this.entryForm = this.fb.group({
      vehicleNo: ['', Validators.required],
      category: ['', Validators.required],
      id: ['', Validators.required]
    });
  }

  submitEntry(): void {
    if (this.entryForm.valid) {
      const { vehicleNo, category, id } = this.entryForm.value;

      this.authVehicleEntryService.enterVehicle(vehicleNo, category, id).subscribe({
        next: (response: string) => {
          this.responseMessage = response;

          // Adjust response color based on result
          if (response === 'success') {
            this.responseColor = 'green';
          } else if (response === 'entry already done') {
            this.responseColor = 'orange';
          } else if (response === 'not registered vehicle') {
            this.responseColor = 'darkred';
          } else if (response.startsWith('Custom Error')) {
            this.responseColor = 'crimson';
          } else {
            this.responseColor = 'red';
          }
        },
        error: (err) => {
          this.responseMessage = 'An error occurred while submitting the entry.';
          this.responseColor = 'red';
          console.error(err);
        }
      });
    } else {
      this.responseMessage = 'Please fill in all required fields.';
      this.responseColor = 'red';
    }
  }
}
