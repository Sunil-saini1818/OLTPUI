import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibraryService } from '../../services/library.service';
import { LibraryDetails } from '../../models/library-details';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-library-registration',
  templateUrl: './new-library.component.html',
  styleUrls: ['./new-library.component.css']
})
export class NewLibraryComponent implements OnInit {
  libraryForm!: FormGroup;

  constructor(private fb: FormBuilder, private libraryService: LibraryService,private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.libraryForm = this.fb.group({
      collegeId: ['',Validators.required],
      libId: ['', Validators.required],
      libName: ['', Validators.required],
      noOfStudent: [''],
      carpetArea: ['', Validators.required],
      initialVolume:['', Validators.required],
      avgAddBook: ['', Validators.required],
      noOfTechJournals: ['', Validators.required],
      noOfSections: ['', Validators.required],
      status: ['Active', Validators.required],
      readingSection: ['yes'],
      digitalLibrary: ['yes'],
      date:new Date().toISOString() 
    });
  }

  onSubmit(): void {
    if (this.libraryForm.valid) {
      const payload: LibraryDetails = {
        cid: this.libraryForm.value.collegeId,
        libid: this.libraryForm.value.libId,
        ...this.libraryForm.value
      };
      console.log(this.libraryForm.value);
      this.libraryService.createLibrary(payload).subscribe({
      next: () => {
        this.snackBar.open('Library created successfully!', 'Close', {
          duration: 3000,
          verticalPosition: 'top',
          horizontalPosition: 'center',
          panelClass: ['snackbar-success'],
        });

        this.libraryForm.reset(); // Optional: reset form after successful submission
      },
      error: () => {
        this.snackBar.open('Error creating library.', 'Close', {
          duration: 3000,
          verticalPosition: 'top',
          horizontalPosition: 'center',
          panelClass: ['snackbar-error'],
        });
      }
    });
  } else {
    this.snackBar.open('Please fill all required fields.', 'Close', {
      duration: 3000,
      verticalPosition: 'top',
      horizontalPosition: 'center',
      panelClass: ['snackbar-error'],
    });
    }
  }
}
