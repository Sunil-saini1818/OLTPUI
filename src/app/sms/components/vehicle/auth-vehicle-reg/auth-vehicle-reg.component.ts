import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthVehicleRegService } from '../../../services/auth-vehicle-reg-service.service';

import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth-vehicle-reg',
  templateUrl: './auth-vehicle-reg.component.html',
  styleUrls: ['./auth-vehicle-reg.component.css']
})
export class AuthVehicleRegComponent implements OnInit {
  regVehicleForm!: FormGroup;
  responseMessage = '';

  constructor(
    private fb: FormBuilder,
    private authVehicleRegService : AuthVehicleRegService
  ) {}


ngOnInit(): void {
  this.regVehicleForm = this.fb.group({
    id: ['', Validators.required],
    category: ['', Validators.required],
    vehicleNo: ['', Validators.required],
    regNo: ['', Validators.required]
  });
}

  submitEntry(): void {
    if (this.regVehicleForm.invalid) return;

    const { id, category, vehicleNo, regNo } = this.regVehicleForm.value;

    this.authVehicleRegService.registerVehicle(id, category, vehicleNo, regNo).subscribe({
      next: (res: string) => {
        this.responseMessage = res;

        if (res === 'success') {
          alert('Vehicle registered successfully!');
          this.regVehicleForm.reset();
        } else if (res === 'wrong id') {
          alert('ID not found.');
        } else if (res === 'failure') {
          alert('Vehicle registration failed.');
        } else {
          alert('Unexpected response: ' + res);
        }
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error registering vehicle.');
      }
    });
  }
}
