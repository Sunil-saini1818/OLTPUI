
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EditScheduleService } from 'src/app/sms/services/admin/edit-schedule.service';


@Component({
  selector: 'app-edit-schedule',
  templateUrl: './edit-schedule.component.html',
})
export class EditScheduleComponent {
  scheduleForm: FormGroup;
  resultMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private scheduleService: EditScheduleService
  ) {
    this.scheduleForm = this.fb.group({
      scheduleId: ['', Validators.required],
      scheduleStartTime: ['', Validators.required],
      scheduleEndTime: ['', Validators.required],
      scheduleAddDate: ['', Validators.required],
      staffId: ['', Validators.required],
      postingPlace: ['', Validators.required],
      scheduleType: ['', Validators.required],
      scheduleStatus: ['', Validators.required],
      scheduleName: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.scheduleForm.valid) {
      const schedule = this.scheduleForm.value; // plain object here
      this.scheduleService.editSchedule(schedule).subscribe({
        next: (res) => (this.resultMessage = res),
        error: (err) => (this.resultMessage = 'Update failed: ' + err.message),
      });
    }
  }
}
