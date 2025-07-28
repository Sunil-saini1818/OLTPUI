import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegVehicleExitService } from 'src/app/sms/services/reg-vehicle-exit-service.service';


@Component({
  selector: 'app-reg-vehicle-exit',
  templateUrl: './reg-vehicle-exit.component.html',
  styleUrls: ['./reg-vehicle-exit.component.css']
})
export class RegVehicleExitComponent implements OnInit {
  exitForm!: FormGroup;
  responseMessage = '';

  constructor(
    private fb: FormBuilder,
    private regVehicleExitService: RegVehicleExitService
  ) {}

  ngOnInit(): void {
    this.exitForm = this.fb.group({
      vehicleNo: ['', Validators.required]
    });
  }

  submitExit() {
    if (this.exitForm.invalid) return;

    const no = this.exitForm.value.vehicleNo;
    this.regVehicleExitService.exitVehicle(no).subscribe({
      next: (res) => {
        this.responseMessage = res;

        if (res === 'success') {
          alert('Vehicle exit successful!');
          this.exitForm.reset();
        } else if (res === 'exit already done') {
          alert('Vehicle exit already processed.');
        } else if (res === 'entry not done') {
          alert('Vehicle entry not done yet.');
        } else if (res === 'wrong id') {
          alert('Invalid vehicle registration number.');
        } else if (res === 'failure') {
          alert('Vehicle exit failed.');
        } else {
          alert('Unexpected response: ' + res);
        }
      },
      error: (err) => {
        console.error(err);
        alert('Error submitting vehicle exit');
      }
    });
  }
}
