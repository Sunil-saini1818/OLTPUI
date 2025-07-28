import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { MatSnackBar } from '@angular/material/snack-bar';
import { SubmitReportService } from 'src/app/sms/services/report/submit-report.service';

@Component({
  selector: 'app-submit-report',
  templateUrl: './submit-report.component.html',
  styleUrls: ['./submit-report.component.css']
})
export class SubmitReportComponent implements OnInit {
  reportForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private reportService: SubmitReportService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
   
    this.reportForm = this.fb.group({
  id: ['', Validators.required],
  type: ['', Validators.required],  
  sub: ['', Validators.required],   
  content: ['', Validators.required]
});

   
  }
onSubmit(): void {
  if (this.reportForm.valid) {
    const { id, type, sub, content } = this.reportForm.value;
    this.reportService.submitReport(id, type, sub, content).subscribe({
      next: (res) => this.snackBar.open(res, 'Close', { duration: 3000 }),
      error: (err) => this.snackBar.open('Submission failed', 'Close', { duration: 3000 })
    });
  }
}

    }
