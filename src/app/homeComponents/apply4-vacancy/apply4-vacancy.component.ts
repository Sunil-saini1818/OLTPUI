import { AfterContentChecked, AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicantBasic } from 'src/app/homeInterfaces/ApplicantBasic';
import { VacancyService } from 'src/app/homeServices/vacancy.service';

@Component({
  selector: 'app-apply4-vacancy',
  templateUrl: './apply4-vacancy.component.html',
  styleUrls: ['./apply4-vacancy.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Apply4VacancyComponent implements OnInit, AfterContentChecked {
  vacancyId: string | null = null;
  currentPage: 'personal' | 'educational' = 'personal';
  personalForm: FormGroup;
  educationForm: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  applicantId: string | null = null;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private vacancyService: VacancyService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {
    // Initialize personal form
    this.personalForm = this.fb.group({
      salutation: ['', Validators.required],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      middleName: [''],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      dateOfBirth: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
    });

    // Initialize education form to match template
    this.educationForm = this.fb.group({
      tenth: this.fb.group({
        board: ['', Validators.required],
        year: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
        marks: ['', [Validators.required, Validators.min(0)]],
        tmarks: ['', [Validators.required, Validators.min(0)]]
      }),
      twelfth: this.fb.group({
        board: ['', Validators.required],
        year: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
        marks: ['', [Validators.required, Validators.min(0)]],
        tmarks: ['', [Validators.required, Validators.min(0)]]
      }),
      diploma: this.fb.group({
        hasDiploma: ['no'],
        marks: [''],
        tmarks: [''],
        university: [''],
        year: ['']
      }),
      graduation: this.fb.group({
        ugUniversity: ['', Validators.required],
        ugYear: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
        ugMarks: ['', [Validators.required, Validators.min(0)]],
        ugMaxMarks: [''],
        pgUniversity: [''],
        pgYear: ['', [Validators.min(1900), Validators.max(new Date().getFullYear())]],
        pgMarks: [''],
        pgMaxMarks: ['']
      }),
      highestQualification: this.fb.group({
        qualification: ['', Validators.required],
        university: ['', Validators.required],
        year: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
        percentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
        description: ['']
      })
    });

    // Toggle validators for diploma fields based on hasDiploma
    this.educationForm.get('diploma.hasDiploma')?.valueChanges.subscribe(value => {
      console.log('Diploma hasDiploma changed:', value); // Debug log
      const diplomaGroup = this.educationForm.get('diploma') as FormGroup;
      if (value === 'no') {
        diplomaGroup.get('marks')?.clearValidators();
        diplomaGroup.get('tmarks')?.clearValidators();
        diplomaGroup.get('university')?.clearValidators();
        diplomaGroup.get('year')?.clearValidators();
      } else {
        diplomaGroup.get('marks')?.setValidators([Validators.required, Validators.min(0)]);
        diplomaGroup.get('tmarks')?.setValidators([Validators.required, Validators.min(0)]);
        diplomaGroup.get('university')?.setValidators(Validators.required);
        diplomaGroup.get('year')?.setValidators([Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]);
      }
      diplomaGroup.get('marks')?.updateValueAndValidity();
      diplomaGroup.get('tmarks')?.updateValueAndValidity();
      diplomaGroup.get('university')?.updateValueAndValidity();
      diplomaGroup.get('year')?.updateValueAndValidity();
      this.zone.run(() => {
        setTimeout(() => {
          this.cdr.markForCheck(); // Mark for check with OnPush
        }, 100);
      });
    });
  }

  ngOnInit() {
    // Get vacancyId from history.state or route params
    const stateVacancyId = history.state?.vacancyId;
    if (stateVacancyId && typeof stateVacancyId === 'string') {
      this.vacancyId = stateVacancyId.trim();
    } else {
      const routeVacancyId = this.route.snapshot.paramMap.get('id');
      this.vacancyId = routeVacancyId ? routeVacancyId.trim() : null;
    }

    if (!this.vacancyId) {
      this.errorMessage = 'No vacancy selected. Please go back and select a vacancy.';
      this.cdr.markForCheck();
    }
    console.log('ngOnInit: vacancyId=', this.vacancyId); // Debug log
  }

  ngAfterContentChecked() {
    // Force change detection after content is checked
    this.zone.run(() => {
      this.cdr.markForCheck();
    });
  }

  goToEducational() {
    this.personalForm.markAllAsTouched();
    if (this.personalForm.valid) {
      this.zone.run(() => {
        console.log('Switching to educational page'); // Debug log
        this.currentPage = 'educational';
        setTimeout(() => {
          this.educationForm.markAllAsTouched(); // Trigger validation
          this.cdr.markForCheck(); // Mark for check with OnPush
          console.log('Educational page rendered'); // Debug log
        }, 100); // Increased delay for Material components
      });
    }
  }

  goBackToPersonal() {
    this.zone.run(() => {
      console.log('Switching to personal page'); // Debug log
      this.currentPage = 'personal';
      setTimeout(() => {
        this.personalForm.markAllAsTouched(); // Trigger validation
        this.cdr.markForCheck(); // Mark for check with OnPush
        console.log('Personal page rendered'); // Debug log
      }, 100);
    });
  }

  shouldShowDiplomaFields(): boolean {
    const show = this.educationForm.get('diploma.hasDiploma')?.value === 'yes';
    this.zone.run(() => {
      setTimeout(() => {
        this.cdr.markForCheck(); // Mark for check with OnPush
        console.log('Diploma fields visibility:', show); // Debug log
      }, 100);
    });
    return show;
  }

  submitApplication() {
    this.personalForm.markAllAsTouched();
    this.educationForm.markAllAsTouched();

    if (!this.vacancyId) {
      this.errorMessage = 'Vacancy ID is missing. Cannot submit application.';
      this.cdr.markForCheck();
      return;
    }

    if (this.personalForm.valid && this.educationForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = null;

      // Format dateOfBirth safely
      let formattedDOB = '';
      try {
        const dob = new Date(this.personalForm.value.dateOfBirth);
        if (!isNaN(dob.getTime())) {
          formattedDOB = dob.toISOString().split('T')[0];
        }
      } catch {
        formattedDOB = '';
      }

      // Prepare application data with nested education structure
      const applicationData: ApplicantBasic = {
        vacancyId: this.vacancyId,
        salutation: this.personalForm.value.salutation,
        firstName: this.personalForm.value.firstName,
        middleName: this.personalForm.value.middleName,
        lastName: this.personalForm.value.lastName,
        dateOfBirth: formattedDOB,
        email: this.personalForm.value.email,
        phone: this.personalForm.value.phone,
        education: {
          tenth: this.educationForm.value.tenth,
          twelfth: this.educationForm.value.twelfth,
          diploma: this.educationForm.value.diploma.hasDiploma === 'yes' ? this.educationForm.value.diploma : undefined,
          graduation: this.educationForm.value.graduation,
          highestQualification: this.educationForm.value.highestQualification
        }
      };

      console.log('Submitting application:', applicationData); // Debug log
      this.vacancyService.applyForVacancy(applicationData).subscribe({
        next: (data) => {
          this.isSubmitting = false;
          this.applicantId=data
          console.log(this.applicantId);
          this.router.navigate(['/home/referenceOfapplicant'], { state: { applicantId: this.applicantId } });
        },
        error: () => {
          this.errorMessage = 'Failed to submit application. Please try again later.';
          this.isSubmitting = false;
          this.cdr.markForCheck(); // Ensure error message renders
        }
      });
    }
  }
}