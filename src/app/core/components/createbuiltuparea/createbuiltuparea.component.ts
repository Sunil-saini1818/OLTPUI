import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-createbuiltuparea',
  templateUrl: './createbuiltuparea.component.html',
  styleUrls: ['./createbuiltuparea.component.css']
})
export class CreatebuiltupareaComponent {
  areaForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.areaForm = this.fb.group({
      instructionalArea: ['', [Validators.required, Validators.min(0)]],
      administrativeArea: ['', [Validators.required, Validators.min(0)]],
      amenitiesArea: ['', [Validators.required, Validators.min(0)]],
      accessArea: ['', [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit(): void {
    if (this.areaForm.valid) {
      console.log('Area Submitted:', this.areaForm.value);
      // Here you can send data to backend or perform other actions
    }
  }
}
