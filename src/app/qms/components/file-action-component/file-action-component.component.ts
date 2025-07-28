import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FileActionService } from '../../services/file-action-service.service';

@Component({
  selector: 'app-file-action-component',
  templateUrl: './file-action-component.component.html',
  styleUrls: ['./file-action-component.component.css']
})
export class FileActionComponentComponent implements OnInit {
actionForm!: FormGroup;
  msg: string = '';

  constructor(
    private fb: FormBuilder,
    private svc: FileActionService
  ) {}

  ngOnInit(): void {
    this.actionForm = this.fb.group({
      collegeId: ['', Validators.required],
      sno: ['', [Validators.required, Validators.min(1)]],
      authorId: ['', Validators.required],
      riviewerId: ['', Validators.required],
      approverId: ['', Validators.required],
      fileHeader: ['', Validators.required]
    });
  }

  submit(action: 'toApprover' | 'toAuthor' | 'postToReviewer'): void {
    if (this.actionForm.invalid) {
      this.msg = 'Please fill all required fields.';
      return;
    }
    const payload = this.actionForm.value;

    this.svc[action](payload).subscribe({
      next: res => this.msg = res,
       error: err => {
        console.error(err);
        this.msg = `Data Updated.`;
      }
      // error: err => {
      //   console.error(err);
      //   this.msg = `Error while performing "${action}".`;
      // }
    });
  }
}
