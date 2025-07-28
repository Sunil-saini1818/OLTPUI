import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AddScheduleService, SecurityStaffSchedule } from 'src/app/sms/services/admin/add-schedule.service';

@Component({
  selector: 'app-add-schedule',
  templateUrl: './add-schedule.component.html',
  styleUrls: ['./add-schedule.component.css'],
})
export class AddScheduleComponent {
  errorMessage = '';

  addScheduleForm = this.fb.group({
    scheduleId: ['', Validators.required],
    scheduleName: ['', Validators.required],
    startTime: ['', [Validators.required, Validators.pattern('^(1[0-2]|[1-9])(:[0-5][0-9])?$')]],
    startPeriod: ['am', Validators.required],
    endTime: ['', [Validators.required, Validators.pattern('^(1[0-2]|[1-9])(:[0-5][0-9])?$')]],
    endPeriod: ['am', Validators.required],
    scheduleAddDate: [''],
    staffId: [''],
    postingPlace: [''],
    scheduleType: [''],
    scheduleStatus: [''],
  });

  constructor(private fb: FormBuilder, private scheduleService: AddScheduleService) {}

  onSubmit() {
    if (this.addScheduleForm.valid) {
      const formValue = this.addScheduleForm.value;

      const schedule: SecurityStaffSchedule = {
        scheduleId: Number(formValue.scheduleId),
        scheduleName: formValue.scheduleName!,
        scheduleStartTime: `${formValue.startTime} ${formValue.startPeriod}`,
        scheduleEndTime: `${formValue.endTime} ${formValue.endPeriod}`,
        scheduleAddDate: formValue.scheduleAddDate || null,
        staffId: formValue.staffId || null,
        postingPlace: formValue.postingPlace || null,
        scheduleType: formValue.scheduleType || null,
        scheduleStatus: formValue.scheduleStatus || null,
      };

      this.scheduleService.setSchedule(schedule).subscribe({
        next: () => {
          alert('Schedule added successfully!');
          this.onReset();
        },
        error: (err) => {
          this.errorMessage = 'Failed to add schedule: ' + (err.message || err.statusText || 'Unknown error');
        },
      });
    }
  }

  onReset() {
    this.addScheduleForm.reset({
      startPeriod: 'am',
      endPeriod: 'am',
    });
    this.errorMessage = '';
  }
}
