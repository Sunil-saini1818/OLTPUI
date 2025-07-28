import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AddSurveyComponentService, SurveyComponent } from '../../services/add-survey-component.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-component',
  templateUrl: './add-component.component.html',
  styleUrls: ['./add-component.component.css']
})
export class AddComponentComponent {
  componentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private surveyService: AddSurveyComponentService,
     private router: Router
  ) {
    this.componentForm = this.fb.group({
      componentId: ['', Validators.required],
      componentName: ['', Validators.required],
      numberOfSurvey: ['', Validators.required]
    });
  }

  onSubmit(): void {
      if (this.componentForm.valid) {
    const fv = this.componentForm.value;
    const formData: SurveyComponent = {
      componentId: fv.componentId,
      componentName: fv.componentName,
      numberOfSurvey: Number(fv.numberOfSurvey)
    };

    this.surveyService.addComponent(formData).subscribe({
      next: () => {
        alert('Component submitted successfully!');
        // Success me redirect
        this.router.navigate(['/ems/available-surveys'] ); // Apna success wala route yahan likho
      },
      error: err => {
        alert('Error: ' + err.message);
        // Failure me redirect
        this.router.navigate(['/ems/app-failed-transaction']); // Apna failure wala route yahan likho
      }
    });
  } else {
    alert('Please fill all required fields.');
  }
}
}
