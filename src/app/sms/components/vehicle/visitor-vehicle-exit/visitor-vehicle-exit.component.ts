import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VisitorVehicleExitService } from 'src/app/sms/services/visitor-vehicle-exit.service';

@Component({
  selector: 'app-visitor-vehicle-exit',
  templateUrl: './visitor-vehicle-exit.component.html',
  styleUrls: ['./visitor-vehicle-exit.component.css']
})
export class VisitorVehicleExitComponent implements OnInit {
  exitForm!: FormGroup;

  constructor(private fb: FormBuilder, private exitService: VisitorVehicleExitService) {}

  ngOnInit() {
    this.exitForm = this.fb.group({
      visitorId: ['', Validators.required],
      vehicleNo: ['', Validators.required]
    });
  }
submitExitForm() {
  if (this.exitForm.valid) {
    const visitorId = this.exitForm.value.visitorId;
    const vehicleNo = this.exitForm.value.vehicleNo;

    this.exitService.submitVehicleExit(visitorId, vehicleNo).subscribe({
      next: (response) => {
        alert('Vehicle exit successful!');
        console.log('Server response:', response);
        this.exitForm.reset();
      },
      error: (err) => {
        alert('Failed to submit vehicle exit');
        console.error('Error:', err);
      }
    });
  } else {
    alert('Please fill all required fields.');
  }
}

  }
