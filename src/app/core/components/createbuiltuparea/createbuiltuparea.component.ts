import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AreaService, Area } from '../../services/area.service';
@Component({
  selector: 'app-createbuiltuparea',
  templateUrl: './createbuiltuparea.component.html',
  styleUrls: ['./createbuiltuparea.component.css']
})
export class CreatebuiltupareaComponent {
  areaForm: FormGroup;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private areaService: AreaService) {
    this.areaForm = this.fb.group({
      instructionalArea: [null, [Validators.required, Validators.min(0)]],
      administrativeArea: [null, [Validators.required, Validators.min(0)]],
      amenitiesArea: [null, [Validators.required, Validators.min(0)]],
      circulationArea: [null, [Validators.required, Validators.min(0)]],

      collegeId: this.fb.group({
        collegeId: ['skit']
      })
    });
  }
  get formProgress(): number {

  let progress = 0;

  if (this.areaForm.get('instructionalArea')?.value) progress += 25;
  if (this.areaForm.get('administrativeArea')?.value) progress += 25;
  if (this.areaForm.get('amenitiesArea')?.value) progress += 25;
  if (this.areaForm.get('circulationArea')?.value) progress += 25;

  return progress;

}

  onSubmit(): void {
    if (this.areaForm.valid) {
      const areaData = this.areaForm.value;

      this.areaService.createArea(areaData).subscribe({
        next: (response) => {
          this.successMessage = 'Area data saved successfully!';
          this.errorMessage = null;
          this.areaForm.reset();
          this.areaForm.patchValue({
            collegeId: {
              collegeId: 'skit'
            }
          });
        },
        error: (error) => {
          console.error('Error creating area:', error);
        }
      });
    }
  }
}
