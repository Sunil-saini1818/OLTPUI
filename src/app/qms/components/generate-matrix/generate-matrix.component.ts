import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GenerateMatrixService } from '../../services/generate-matrix.service';

@Component({
  selector: 'app-generate-matrix',
  templateUrl: './generate-matrix.component.html',
  styleUrls: ['./generate-matrix.component.css']
})
export class GenerateMatrixComponent implements OnInit {
  matrixForm!: FormGroup;
  submitting = false;
  serverResponse: string | null = null;

  constructor(
    private fb: FormBuilder,
    private generateMatrixService: GenerateMatrixService
  ) {}

  ngOnInit(): void {
    this.matrixForm = this.fb.group({
      matrixId: [null],  // optional, remove Validators if needed
      matrixName: ['', Validators.required],
      discription: [''],
      lebal: [''],
      template: [null, Validators.required]  // just template id input
    });
  }

  onSubmit(): void {
  if (this.matrixForm.invalid) return;

  this.submitting = true;

  const formValue = this.matrixForm.value;

  // Wrap template id inside an object as backend expects SarTemp object
  const payload = [{
    matrixId: formValue.matrixId,
    matrixName: formValue.matrixName,
    discription: formValue.discription,
    lebal: formValue.lebal,
    template: { id: formValue.template }  // template as object with id
  }];

  this.generateMatrixService.createSarMatrix(payload).subscribe({
    next: (res) => {
      this.serverResponse = 'Matrix created successfully!';
      this.submitting = false;
      this.matrixForm.reset();
    },
    error: (err) => {
      this.serverResponse = 'Failed to create matrix.';
      this.submitting = false;
      console.error(err);
    }
  });
}

}
