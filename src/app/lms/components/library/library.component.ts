import { Component } from '@angular/core';
import { LibraryService } from 'src/app/lms/services/library.service';
import { LibraryDetails } from '../../models/library-details';

@Component({
  selector: 'app-library-details',
  templateUrl: './library.component.html',
  styleUrls: ['./library.component.css']
})
export class LibraryComponent {
  collegeId = '';
  libraryDetails?: LibraryDetails;
  errorMessage = '';

  constructor(private libraryService: LibraryService) { }

  fetchLibraryDetails() {
    this.errorMessage = '';
    if (!this.collegeId.trim()) {
      this.errorMessage = 'Please enter a college ID';
      this.libraryDetails = undefined;
      return;
    }

    this.libraryService.getLibraryDetails(this.collegeId.trim()).subscribe({
  next: (data: LibraryDetails) => {
    if (data && data.date) {
      data.date = new Date(data.date);
    }
    this.libraryDetails = data;
  },
  error: (err) => {
    this.errorMessage = 'Error fetching library details.';
    this.libraryDetails = undefined;
    console.error(err);
  }
});

  }
}
