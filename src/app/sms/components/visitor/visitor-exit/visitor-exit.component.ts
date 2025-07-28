import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { VisitorExitService } from 'src/app/sms/services/visitor/visitor-exit.service';

@Component({
  selector: 'app-visitor-exit',
  templateUrl: './visitor-exit.component.html',
  styleUrls: ['./visitor-exit.component.css']
})
export class VisitorExitComponent {
  // Reactive form with visitorId field, required and only digits allowed
 visitorExitForm = this.fb.group({
  visitorId: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+$')]]
});


  errorMessage = ''; // To display error messages
  successMessage = ''; // To display success messages
  loading = false; // Loading indicator flag

  constructor(private fb: FormBuilder, private visitorExitService: VisitorExitService) {}

  onSubmit() {
    // If form is invalid, mark fields as touched to show validation errors and exit
    if (this.visitorExitForm.invalid) {
      this.visitorExitForm.markAllAsTouched();
      return;
    }

    // Reset messages and enable loading spinner
    this.errorMessage = '';
    this.successMessage = '';
    this.loading = true;

    // Extract visitorId from form - use non-null assertion as Validators.required is present
    const visitorId = this.visitorExitForm.value.visitorId!;

    // Call the service method to exit visitor
    this.visitorExitService.exitVisitor(visitorId).subscribe({
      next: () => {
       
        this.loading = false;
        this.successMessage = 'Visitor exit recorded successfully.';
        this.visitorExitForm.reset();
      },
      error: (err: HttpErrorResponse) => {
        // On error: disable loading, show error message from backend or generic
        this.loading = false;
        this.errorMessage = err.error?.message || 'Failed to record visitor exit.';
      }
    });
  }
}
