import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SarService } from '../../services/sar.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-create-sar',
  templateUrl: './create-sar.component.html',
  styleUrls: ['./create-sar.component.css']
})
export class CreateSarComponent implements OnInit {
  sarForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private sarService: SarService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.sarForm = this.fb.group({
      id: [null, Validators.required],  // Document ID (manual entry)
      name: ['', Validators.required],
      author: ['', Validators.required],
      riviewer: ['', Validators.required],
      collegeId: ['', Validators.required],
      universityId: ['', Validators.required],
      reason: ['Initial submission', Validators.required],
      rejected: [1],
      status: ['pending', Validators.required],
      templateName: this.fb.group({
        id: [23, Validators.required] // Template ID, fixed or selectable
      }),
      batch_id: this.fb.group({
        batchId: [9, Validators.required] // Batch ID, fixed or selectable
      }),
      timestamp: [new Date().toISOString()]
    });
  }

  onSubmit(): void {
    if (this.sarForm.valid) {
      this.sarService.createSar(this.sarForm.value).subscribe({
        next: () => {
          this.snackBar.open('SAR document created successfully!', 'Close', {
            duration: 3000
          });
          this.sarForm.reset();
        },
        error: () => {
          this.snackBar.open('Failed to create SAR document. Please try again.', 'Close', {
            duration: 3000
          });
        }
      });
    }
  }
}
