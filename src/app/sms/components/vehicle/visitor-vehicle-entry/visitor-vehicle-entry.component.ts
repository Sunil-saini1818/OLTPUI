import { Component, OnInit } from '@angular/core';
import { FormGroup,FormBuilder, FormControl, Validators } from '@angular/forms';
import { VisitorVehicleService } from 'src/app/sms/services/visitor-vehicle.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-visitor-vehicle-entry',
  templateUrl: './visitor-vehicle-entry.component.html',
  styleUrls: ['./visitor-vehicle-entry.component.css']
})
export class VisitorVehicleEntryComponent implements OnInit {
  visitorVehicleForm!: FormGroup;

  constructor(private fb: FormBuilder, private vehicleService: VisitorVehicleService) {}

  ngOnInit() {
    this.visitorVehicleForm = this.fb.group({
      visitorId: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      address: ['', Validators.required],
      vehicleType: ['', Validators.required],
      vehicleNo: ['', Validators.required]
    });
  }

  submitForm() {
    if (this.visitorVehicleForm.valid) {
      this.vehicleService.submitVehicleEntry(this.visitorVehicleForm.value).subscribe({
        next: () => {
          alert('Vehicle entry successful!');
          this.visitorVehicleForm.reset();
        },
        error: (err) => {
          alert('Failed to submit vehicle entry');
          console.error('Error:', err);
        }
      });
    }
  }}