import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { VacancyService } from 'src/app/homeServices/vacancy.service';

@Component({
  selector: 'app-compassionate-applicant',
  templateUrl: './compassionate-applicant.component.html',
  styleUrls: ['./compassionate-applicant.component.css']
})
export class CompassionateApplicantComponent implements OnInit {
  employeeForm: FormGroup;
  applicantId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private employeeService: VacancyService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.employeeForm = this.fb.group({
      employeeId: ['', Validators.required],
      reason: ['', Validators.required],
      relation: ['']
    });
  }

  ngOnInit(): void {
    // Retrieve applicantId from router state
    const navigation = this.router.getCurrentNavigation();
    let applicantId = navigation?.extras?.state?.['applicantId'];

    if (!applicantId) {
      applicantId = this.route.snapshot.queryParams['applicantId'];
    }

    this.applicantId = applicantId;
    console.log('Applicant ID:', this.applicantId);
  }

  onSubmit(): void {
    if (this.employeeForm.valid && this.applicantId) {
      const payload = {
        ...this.employeeForm.value,
        applicantId: this.applicantId
      };
      this.employeeService.submitEmployeeDetails(payload).subscribe({
        next: (response) => {
          this.snackBar.open('Employee details submitted successfully!', 'Close', {
            duration: 3000
          });
          this.employeeForm.reset();
          this.router.navigate(['/home/applicantSuccess'],{ queryParams: { applicantId: this.applicantId }});
        },
        error: (error) => {
          this.snackBar.open('Error submitting employee details.', 'Close', {
            duration: 3000
          });
          console.error('Error:', error);
        }
      });
    } else {
      this.snackBar.open('Applicant ID is missing or form is invalid.', 'Close', {
        duration: 3000
      });
    }
  }
}