import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthVehicleEntryService } from 'src/app/sms/services/auth-vehicle-entryexit.service'; // or your service

@Component({
  selector: 'app-auth-vehicle-exit',
  templateUrl: './auth-vehicle-exit.component.html',
  styleUrls: ['./auth-vehicle-exit.component.css']
})
export class AuthVehicleExitComponent {
  exitForm: FormGroup;
  responseMessage: string = '';
  postedData: any = null; // To hold exit data object if returned

  constructor(
    private fb: FormBuilder,
    private authVehicleEntryService: AuthVehicleEntryService // reuse same service if you want
  ) {
    this.exitForm = this.fb.group({
      category: ['', Validators.required],
      id: ['', Validators.required],
      vehicleNo: ['', Validators.required]
    });
  }

  submitExit(): void {
    if (this.exitForm.valid) {
      const { category, id, vehicleNo } = this.exitForm.value;

      this.authVehicleEntryService.exitVehicle(category, id, vehicleNo).subscribe({
        next: (response: any) => {
          // Response is string or JSON string or object depending on backend
          if (typeof response === 'string') {
            this.responseMessage = response;
            this.postedData = null;
          } else if (typeof response === 'object') {
            // If backend returns JSON object for exit data, show it
            this.postedData = response;
            this.responseMessage = 'success';
          } else {
            this.responseMessage = 'Unexpected response from server.';
            this.postedData = null;
          }
        },
        error: (err) => {
          this.responseMessage = 'An error occurred while submitting the exit.';
          this.postedData = null;
          console.error(err);
        }
      });
    } else {
      this.responseMessage = 'Please fill in all required fields.';
      this.postedData = null;
    }
  }
}
