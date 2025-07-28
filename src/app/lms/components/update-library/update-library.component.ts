import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibraryService } from '../../services/library.service';
import { LibraryDetails } from '../../models/library-details';

@Component({
  selector: 'app-library-update',
  templateUrl: './update-library.component.html',
  styleUrls: ['./update-library.component.css']
})
export class UpdateLibraryComponent implements OnInit {
  library1Form!: FormGroup;

  constructor(private fb: FormBuilder, private libraryService: LibraryService) {}

  ngOnInit(): void {
    this.library1Form = this.fb.group({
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
    if (this.library1Form.valid) {
      const payload: LibraryDetails = {
        cid: this.library1Form.value.collegeId,
        libid: this.library1Form.value.libId,
        ...this.library1Form.value
      };
      console.log("SuccessFully Updated Library");
      this.libraryService.updateLibrary(payload).subscribe({
        next: () => alert('Library Updated successfully!'),
        error: () => alert('Error creating library.')
      });
    }
  }
}
