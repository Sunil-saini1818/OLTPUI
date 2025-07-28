// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
// import { GraduateAttributesService } from '../../services/graduate-attributes.service';
// import { MatSnackBar } from '@angular/material/snack-bar';

// @Component({
//   selector: 'app-graduate-attributes',
//   templateUrl: './graduate-attributes.component.html',
//   styleUrls: ['./graduate-attributes.component.css'],
// })
// export class GraduateAttributesComponent implements OnInit {
//   gaForm!: FormGroup;
//   submitting = false;

//   constructor(
//     private fb: FormBuilder,
//     private gaService: GraduateAttributesService,
//     private snackBar: MatSnackBar
//   ) {}

//   ngOnInit(): void {
//     this.gaForm = this.fb.group({
//       graduateAttributes: this.fb.array([this.createGraduateAttributeGroup()]),
//     });
//   }

//   get graduateAttributes(): FormArray {
//     return this.gaForm.get('graduateAttributes') as FormArray;
//   }

//   createGraduateAttributeGroup(): FormGroup {
//     return this.fb.group({
//       id: [null, Validators.required], // Editable and required
//       value: ['', Validators.required],
//       title: ['', Validators.required],
//       ga_no: [null, [Validators.required, Validators.min(1)]],
//       template: this.fb.group({
//         id: [null, Validators.required],
//       }),
//     });
//   }

//   addGraduateAttribute() {
//     this.graduateAttributes.push(this.createGraduateAttributeGroup());
//   }

//   removeGraduateAttribute(index: number) {
//     if (this.graduateAttributes.length > 1) {
//       this.graduateAttributes.removeAt(index);
//     }
//   }

//   // onSubmit() {
//   //   if (this.gaForm.invalid) {
//   //     this.gaForm.markAllAsTouched();
//   //     this.snackBar.open('Please fill all required fields correctly.', 'Close', {
//   //       duration: 3000,
//   //     });
//   //     return;
//   //   }

//   //   this.submitting = true;

//   //   const payload = this.gaForm.value.graduateAttributes;

//   //   this.gaService.createGraduateAttributes(payload).subscribe({
//   //     next: () => {
//   //       this.snackBar.open('Graduate Attributes created successfully!', 'Close', {
//   //         duration: 3000,
//   //       });
//   //       this.gaForm.reset();
//   //       this.gaForm.setControl(
//   //         'graduateAttributes',
//   //         this.fb.array([this.createGraduateAttributeGroup()])
//   //       );
//   //       this.submitting = false;
//   //     },
//   //     error: () => {
//   //       this.snackBar.open('Failed to create Graduate Attributes.', 'Close', {
//   //         duration: 3000,
//   //       });
//   //       this.submitting = false;
//   //     },
//   //   });
//   // }

//   onSubmit() {
//   if (this.gaForm.invalid) {
//     this.gaForm.markAllAsTouched();
//     this.snackBar.open('Please fill all required fields correctly.', 'Close', {
//       duration: 3000,
//     });
//     return;
//   }

//   this.submitting = true;

//   const payload = this.gaForm.value.graduateAttributes;

//   this.gaService.createGraduateAttributes(payload).subscribe({
//     next: (res) => {
//       console.log('Success response:', res); // LOG success
//       this.snackBar.open('Graduate Attributes created successfully!', 'Close', {
//         duration: 3000,
//       });
//       this.gaForm.reset();
//       this.gaForm.setControl(
//         'graduateAttributes',
//         this.fb.array([this.createGraduateAttributeGroup()])
//       );
//       this.submitting = false;
//     },
//     error: (err) => {
//       console.error('Error response:', err); // LOG error
//       this.snackBar.open('Failed to create Graduate Attributes.', 'Close', {
//         duration: 3000,
//       });
//       this.submitting = false;
//     },
//   });
// }

// }
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { GraduateAttributesService } from '../../services/graduate-attributes.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-graduate-attributes',
  templateUrl: './graduate-attributes.component.html',
  styleUrls: ['./graduate-attributes.component.css'],
})
export class GraduateAttributesComponent implements OnInit {
  gaForm!: FormGroup;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private gaService: GraduateAttributesService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.gaForm = this.fb.group({
      graduateAttributes: this.fb.array([this.createGraduateAttributeGroup()]),
    });
  }

  get graduateAttributes(): FormArray {
    return this.gaForm.get('graduateAttributes') as FormArray;
  }

  createGraduateAttributeGroup(): FormGroup {
    return this.fb.group({
      id: [null, Validators.required], // editable and required
      value: ['', Validators.required],
      title: ['', Validators.required],
      ga_no: [null, [Validators.required, Validators.min(1)]],
      template: this.fb.group({
        id: [null, Validators.required],
      }),
    });
  }

  addGraduateAttribute() {
    this.graduateAttributes.push(this.createGraduateAttributeGroup());
  }

  removeGraduateAttribute(index: number) {
    if (this.graduateAttributes.length > 1) {
      this.graduateAttributes.removeAt(index);
    }
  }

  onSubmit() {
    if (this.gaForm.invalid) {
      this.gaForm.markAllAsTouched();
      this.snackBar.open('Please fill all required fields correctly.', 'Close', {
        duration: 3000,
      });
      return;
    }

    this.submitting = true;

    const payload = this.gaForm.value.graduateAttributes;

    this.gaService.createGraduateAttributes(payload).subscribe({
      next: (res: string) => {
        console.log('Success response:', res);
        this.snackBar.open(res || 'Graduate Attributes created successfully!', 'Close', {
          duration: 3000,
        });
        this.gaForm.reset();
        this.gaForm.setControl(
          'graduateAttributes',
          this.fb.array([this.createGraduateAttributeGroup()])
        );
        this.submitting = false;
      },
      error: (err) => {
        console.error('Error response:', err);
        this.snackBar.open('Failed to create Graduate Attributes.', 'Close', {
          duration: 3000,
        });
        this.submitting = false;
      },
    });
  }
}
