import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { VacancyService } from 'src/app/homeServices/vacancy.service';

@Component({
  selector: 'app-referal-applicant',
  templateUrl: './referal-applicant.component.html',
  styleUrls: ['./referal-applicant.component.css']
})
export class ReferalApplicantComponent implements OnInit {
  referringEmployeeForm: FormGroup;
  applicantId: string | null = null;
  employees: any[] = [];

  constructor(
    private fb: FormBuilder,
    private referringEmployeeService: VacancyService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.referringEmployeeForm = this.fb.group({
      referralId: ['', Validators.required],
      empId: ['', Validators.required],
      designation: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Retrieve applicantId from router state, query params, or set default to '9'
    const navigation = this.router.getCurrentNavigation();
    let applicantId = navigation?.extras?.state?.['applicantId'];

    if (!applicantId) {
      applicantId = this.route.snapshot.queryParams['applicantId'];
    }

    this.applicantId = applicantId;
    console.log('Applicant ID:', this.applicantId); // Debugging log

    // Fetch employee names using applicantId
    this.loadEmployeeNames();
  }

  private loadEmployeeNames(): void {
    if (this.applicantId) {
      console.log('Fetching employee names for applicantId:', this.applicantId); // Debugging log
      this.referringEmployeeService.getEmployeeNames(this.applicantId).subscribe({
        next: (data) => {
          console.log('Employee data received:', data); // Debugging log
          this.employees = data || [];
          if (this.employees.length === 0) {
            this.snackBar.open('No employees available for this vacancy.', 'Close', {
              duration: 3000
            });
          }
        },
        error: (error) => {
          this.snackBar.open('Error fetching employee names. Check console for details.', 'Close', {
            duration: 3000
          });
          console.error('Error fetching employee names:', error); // Detailed error log
        }
      });
    } else {
      this.snackBar.open('Applicant ID is not set.', 'Close', {
        duration: 3000
      });
      console.error('No applicantId provided for fetching employee names');
    }
  }

  onSubmit(): void {
    if (this.referringEmployeeForm.valid && this.applicantId) {
      // Find the selected employee to get the full name
      const selectedEmployee = this.employees.find(emp => emp.empId === this.referringEmployeeForm.value.empId);
      if (!selectedEmployee) {
        this.snackBar.open('Selected employee not found. Please select a valid employee.', 'Close', {
          duration: 3000
        });
        return;
      }
      const fullName = `${selectedEmployee.firstName} ${selectedEmployee.middleName ? selectedEmployee.middleName + ' ' : ''}${selectedEmployee.lastName}`;

      const payload = {
        appId: this.applicantId,
        referalId: this.referringEmployeeForm.value.referralId,
        referalName: fullName,
        referalDesignation: this.referringEmployeeForm.value.designation
      };
      console.log('Submitting payload:', payload); // Debugging log
      this.referringEmployeeService.submitReferringEmployeeDetails(payload).subscribe({
        next: (response) => {
          console.log('Submission response:', response); // Debugging log
          this.snackBar.open(`Referring employee details submitted: ${response}`, 'Close', {
            duration: 3000
          });
          this.referringEmployeeForm.reset();
          this.router.navigate(['/home/applicantSuccess'],{ queryParams: { applicantId: this.applicantId }});
        },
        error: (error) => {
          this.snackBar.open('Error submitting referring employee details.', 'Close', {
            duration: 3000
          });
          console.error('Error submitting employee details:', error); // Detailed error log
        }
      });
    } else {
      this.snackBar.open('Applicant ID is missing or form is invalid.', 'Close', {
        duration: 3000
      });
      console.error('Form invalid or applicantId missing:', this.referringEmployeeForm.value, this.applicantId); // Debugging log
    }
  }
}