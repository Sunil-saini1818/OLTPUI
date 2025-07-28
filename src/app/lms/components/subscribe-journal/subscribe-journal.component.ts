import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { JournalService } from '../../services/journal.service';

@Component({
  selector: 'app-subscribe-new-journal',
  templateUrl: './subscribe-journal.component.html',
  styleUrls: ['./subscribe-journal.component.css']
})
export class SubscribeJournalComponent implements OnInit {

  journalForm!: FormGroup;
  resultMessage: string = '';

  constructor(private fb: FormBuilder, private journalService: JournalService) {}

  ngOnInit(): void {
    this.journalForm = this.fb.group({
      vendorId: ['', Validators.required],
      journalName: ['', Validators.required],
      journalType: ['', Validators.required],
     subscriptionStart: ['', Validators.required],
      subscriptionEnd: ['', Validators.required],
      copies: ['', [Validators.required, this.quantityValidator]],
      cost: ['', [Validators.required, this.priceValidator]],
      location: ['', Validators.required],
      collegeId: ['skit'] // hardcoded or fetched from user session
    });
  }

  // Custom validators
  priceValidator(control: AbstractControl): ValidationErrors | null {
    const val = parseFloat(control.value);
    return isNaN(val) || val <= 0 ? { invalidPrice: true } : null;
  }

  quantityValidator(control: AbstractControl): ValidationErrors | null {
    const val = parseInt(control.value, 10);
    return isNaN(val) || val <= 0 || !Number.isInteger(val) ? { invalidQuantity: true } : null;
  }

  onSubmit(): void {
    if (this.journalForm.invalid) {
      this.journalForm.markAllAsTouched();
      return;
    }

    const formData = this.journalForm.value;
     if (formData.vendorId && typeof formData.vendorId ==='string'){
      formData.vendorId={vendorId:formData.vendorId};
    }
      if (formData.collegeId && typeof formData.collegeId ==='string'){
      formData.collegeId={collegeId:formData.collegeId};
    }
    this.journalService.subscribeJournal(formData).subscribe({
      next: res => {
        this.resultMessage = 'Subscription successful';
      },
      error: err => {
        console.log(err);
        this.resultMessage ='Subscription failed. Please try again.';
      }
    });
  }
}
