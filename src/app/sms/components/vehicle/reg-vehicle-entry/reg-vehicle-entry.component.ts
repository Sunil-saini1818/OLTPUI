import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegVehicleEntry } from 'src/app/sms/services/reg-vehicle-entry.service';


@Component({
  selector: 'app-reg-vehicle-entry',
  templateUrl: './reg-vehicle-entry.component.html',
  styleUrls: ['./reg-vehicle-entry.component.css']
})
export class RegVehicleEntryComponent implements OnInit {
  regVehicleForm!: FormGroup;
  responseMessage = '';

  constructor(
    private fb: FormBuilder,
    private regVehicleService: RegVehicleEntry
  ) {}

  ngOnInit(): void {
    this.regVehicleForm = this.fb.group({
      vehicleNo: ['', Validators.required]
    });
  }

submitEntry() {
  if (this.regVehicleForm.invalid) return;

  const no = this.regVehicleForm.value.vehicleNo;
  this.regVehicleService.registerVehicle(no).subscribe({
    next: (res) => {
      this.responseMessage = res;  // just assign the string response

      if (res === 'success') {
        alert('Vehicle entry successful!');
        this.regVehicleForm.reset();
      } else if (res === 'exit not done') {
        alert('Vehicle exit not done from previous entry.');
      } else if (res === 'wrong no') {
        alert('Vehicle number not found.');
      } else if (res === 'failure') {
        alert('Vehicle entry failed.');
      } else {
        alert('Unexpected response: ' + res);
      }
    },
    error: (err) => {
      console.error(err);
      alert('Error submitting vehicle entry');
    }
  });
}

}
