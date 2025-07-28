import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AddNoticeService } from 'src/app/sms/services/notice/add-notice.service';

@Component({
  selector: 'app-add-notice',
  templateUrl: './add-notice.component.html',
  styleUrls: ['./add-notice.component.css']
})
export class AddNoticeComponent implements OnInit {
  noticeForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private noticeService: AddNoticeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.noticeForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      message: ['', [Validators.required, Validators.maxLength(2000)]],
      typeOfAccess: ['', [Validators.required, Validators.maxLength(30)]],
      timeStamp: [new Date().toISOString(), Validators.required],
      collegeId: ['', Validators.required], 
      empId: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.noticeForm.valid) {
      const formValue = this.noticeForm.value;

      const payload = {
        title: formValue.title,
        message: formValue.message,
        typeOfAccess: formValue.typeOfAccess,
        timeStamp: formValue.timeStamp,
        collegeId: {
          collegeId: formValue.collegeId
        },
        sender: {
          empId: formValue.empId
        }
      };

      this.noticeService.addNotice(payload, formValue.collegeId).subscribe({
        next: (res) => {
          this.snackBar.open(res, 'Close', { duration: 3000 });
          this.noticeForm.reset();
        },
        error: (err) => {
          console.error('Error adding notice', err);
          this.snackBar.open('Failed to add notice', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
