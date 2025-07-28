import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {FacultyRequestBooksService } from '../../services/faculty-request-books.service';
import { FacultyRequestBooks } from '../../models/faculty-request-books';
@Component({
  selector: 'app-faculty-view-request',
  templateUrl: './faculty-view-request.component.html',
  styleUrls: ['./faculty-view-request.component.css']
})
export class FacultyViewRequestComponent {
 form: FormGroup;
  bookRequest?: FacultyRequestBooks;
  noRequestNoError = false;
  loading = false;
  cuid = 'skit'; // You can bind this dynamically as needed

  constructor(private fb: FormBuilder, private viewRequestService: FacultyRequestBooksService) {
    this.form = this.fb.group({
      typeofitem: ['book', Validators.required],
      requestNo: ['', [Validators.required, Validators.pattern('^[0-9]+$')]]
    });
  }

  onSubmit() {
    this.noRequestNoError = false;
    this.bookRequest = undefined;

    if (this.form.invalid) {
      return;
    }

    if (this.form.value.typeofitem !== 'book') {
      // Support only 'book' for now
      return;
    }

    this.loading = true;
    const reqNo = +this.form.value.requestNo;

    this.viewRequestService.getRequest(reqNo, this.cuid)
      .subscribe({
        next: data => {
          this.bookRequest = data;
          if (!data) {
            this.noRequestNoError = true;
          }
          this.loading = false;
        },
        error: () => {
          this.noRequestNoError = true;
          this.loading = false;
        }
      });
  }

  bookFields() {
    if (!this.bookRequest) return [];
    return [
      { label: 'Date', value: this.bookRequest.requestDate },
      { label: 'Title', value: this.bookRequest.title },
      { label: 'Author', value: this.bookRequest.author },
      { label: 'Publication', value: this.bookRequest.publication },
      { label: 'Price', value: this.bookRequest.price },
      { label: 'Copies', value: this.bookRequest.copies },
      { label: 'Status', value: this.bookRequest.status }
    ];
  }
}

