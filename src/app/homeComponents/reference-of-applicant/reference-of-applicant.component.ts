import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { VacancyService } from 'src/app/homeServices/vacancy.service';

@Component({
  selector: 'app-reference-of-applicant',
  templateUrl: './reference-of-applicant.component.html',
  styleUrls: ['./reference-of-applicant.component.css']
})
export class ReferenceOfApplicantComponent {
  referenceForm: FormGroup;
  reference1: { document: File | null } = { document: null };
  reference2: { document: File | null } = { document: null };
  reference3: { document: File | null } = { document: null };
  isSubmitting = false;
  errorMessage = '';
  applicantId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private referenceService: VacancyService,
    private cdr: ChangeDetectorRef
  ) {
    // Initialize the form with only category as required
    this.referenceForm = this.fb.group({
      ref1_field1: [''], // r1name
      ref1_field2: [''], // r1mail
      ref1_field3: [''], // r1contact
      ref2_field1: [''], // r2name
      ref2_field2: [''], // r2mail
      ref2_field3: [''], // r2contact
      ref3_field1: [''], // r3name
      ref3_field2: [''], // r3mail
      ref3_field3: [''], // r3contact
      category: ['', Validators.required] // typeCategory
    });

    // Retrieve applicantId from route state
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state as { data?: { applicantId?: string } };
    this.applicantId = state?.data?.applicantId || null;
  }

  onFileChange(event: any, refNumber: number) {
    const file = event.target.files[0];
    if (refNumber === 1) {
      this.reference1.document = file;
    } else if (refNumber === 2) {
      this.reference2.document = file;
    } else if (refNumber === 3) {
      this.reference3.document = file;
    }
  }

  submitReferences() {
    if (this.referenceForm.get('category')?.valid && this.applicantId) {
      this.isSubmitting = true;
      this.errorMessage = '';

      // Prepare JSON data for the 'data' field
      const requestData = {
        applicantId: this.applicantId,
        r1name: this.referenceForm.get('ref1_field1')?.value || null,
        r1mail: this.referenceForm.get('ref1_field2')?.value || null,
        r1contact: this.referenceForm.get('ref1_field3')?.value || null,
        r2name: this.referenceForm.get('ref2_field1')?.value || null,
        r2mail: this.referenceForm.get('ref2_field2')?.value || null,
        r2contact: this.referenceForm.get('ref2_field3')?.value || null,
        r3name: this.referenceForm.get('ref3_field1')?.value || null,
        r3mail: this.referenceForm.get('ref3_field2')?.value || null,
        r3contact: this.referenceForm.get('ref3_field3')?.value || null,
        typeCategory: this.referenceForm.get('category')?.value
      };

      // Prepare FormData
      const formData = new FormData();
      formData.append('data', JSON.stringify(requestData));
      if (this.reference1.document) formData.append('r1lor', this.reference1.document);
      if (this.reference2.document) formData.append('r2lor', this.reference2.document);
      if (this.reference3.document) formData.append('r3lor', this.reference3.document);

      this.referenceService.submitReferences(formData).subscribe({
        next: (response) => {
          this.isSubmitting = false;
          let redirectRoute = '/home';
          switch (requestData.typeCategory) {
            case 'Direct':
              redirectRoute = '/applicantSuccess';
              break;
            case 'Compassionate':
              redirectRoute = '/compassionateApplicant';
              break;
            case 'Referral':
              redirectRoute = '/referalApplicant';
              break;
          }
          this.router.navigate([redirectRoute], { state: { applicantId: this.applicantId } });
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to submit references. Please try again later.';
          this.isSubmitting = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.errorMessage = this.applicantId ? 'Please select a category.' : 'Applicant ID is missing.';
      this.cdr.markForCheck();
    }
  }
}