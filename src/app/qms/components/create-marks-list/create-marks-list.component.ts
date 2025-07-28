import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, FormControl } from '@angular/forms';
import { CreateMarksListService } from '../../services/create-marks-list.service';

@Component({
  selector: 'app-create-marks-list',
  templateUrl: './create-marks-list.component.html',
  styleUrls: ['./create-marks-list.component.css']
})
export class CreateMarksListComponent implements OnInit {

  marksForm: FormGroup;
  message = '';
  messageClass = '';

  constructor(
    private fb: FormBuilder,
    private marksService: CreateMarksListService
  ) {
    this.marksForm = this.fb.group({
      filename: ['', Validators.required],
      ls: this.fb.array([this.fb.control('', Validators.required)]),
      university: this.fb.group({
        uid: ['', Validators.required]
      }),
      college: this.fb.group({
        collegeId: ['', Validators.required],
        university: this.fb.group({
          uid: ['', Validators.required]
        })
      }),
      result: this.fb.group({
        id: [null, Validators.required],
        templateName: ['', Validators.required],
        docType: ['', Validators.required]
      })
    });
  }

  ngOnInit(): void {}

  get ls(): FormArray {
    return this.marksForm.get('ls') as FormArray;
  }

  getEntryControl(index: number): FormControl {
    return this.ls.at(index) as FormControl;
  }

  addEntry() {
    this.ls.push(this.fb.control('', Validators.required));
  }

  removeEntry(index: number) {
    if (this.ls.length > 1) {
      this.ls.removeAt(index);
    }
  }

  onSubmit() {
    if (this.marksForm.invalid) {
      this.message = 'Please fill all required fields.';
      this.messageClass = 'error-message';
      return;
    }

    const formValue = this.marksForm.value;
    this.marksService.createMarksList(formValue).subscribe({
      next: (response) => {
        this.message = response || 'Marks list created successfully!';
        this.messageClass = 'success-message';
        this.marksForm.reset();
        // Reset ls to one empty control after reset
        while (this.ls.length !== 0) {
          this.ls.removeAt(0);
        }
        this.addEntry();
      },
      error: (err) => {
        this.message = 'Error creating marks list.';
        this.messageClass = 'error-message';
        console.error(err);
      }
    });
  }
}
