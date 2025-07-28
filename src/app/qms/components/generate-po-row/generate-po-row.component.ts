import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { GeneratePoRowService, SarMatrixLabel } from '../../services/generate-po-row.service';

@Component({
  selector: 'app-generate-po-row',
  templateUrl: './generate-po-row.component.html',
  styleUrls: ['./generate-po-row.component.css']
})
export class GeneratePoRowComponent {
  labelsForm: FormGroup;
  message = '';

  constructor(private fb: FormBuilder, private service: GeneratePoRowService) {
    this.labelsForm = this.fb.group({
      labelsArray: this.fb.array([this.createLabelGroup()])
    });
  }

  get labelsArray(): FormArray {
    return this.labelsForm.get('labelsArray') as FormArray;
  }

  createLabelGroup(): FormGroup {
    return this.fb.group({
      id: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
      matrixId: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
      labels: ['', Validators.required],
      labelabb: ['', Validators.required]
    });
  }

  addLabel() {
    this.labelsArray.push(this.createLabelGroup());
  }

  removeLabel(index: number) {
    if (this.labelsArray.length > 1) {
      this.labelsArray.removeAt(index);
    }
  }

  onSubmit() {
    if (this.labelsForm.invalid) {
      this.message = 'Please fill in all required fields correctly.';
      this.labelsForm.markAllAsTouched();
      return;
    }

    const labelsToSave: SarMatrixLabel[] = this.labelsArray.value;

    this.service.saveSarMatrixLabels(labelsToSave).subscribe({
      next: () => {
        this.message = 'Data saved successfully!';
        this.labelsForm.reset();
        this.labelsArray.clear();
        this.addLabel();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Error saving data, please try again.';
      }
    });
  }
}
