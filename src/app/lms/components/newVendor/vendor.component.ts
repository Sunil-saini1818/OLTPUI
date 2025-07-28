import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VendorDetails, VendorService } from '../../services/vendor.service';

@Component({
  selector: 'app-add-vendor',
  templateUrl: './vendor.component.html',
  styleUrls: ['./vendor.component.css']
})
export class VendorListComponent implements OnInit {
  vendorForm!: FormGroup;
  resultMessage: string = '';

  constructor(private fb: FormBuilder ,private vendorservice:VendorService) {}

  ngOnInit(): void {
    this.vendorForm = this.fb.group({
      vendorId: ['', Validators.required],
      organization: ['', Validators.required],
      authorisedPerson: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      adderess: ['', Validators.required],
      contactNo: ['', Validators.required],
      officeNo: [''],
      tinNo: [''],
      status: ['', Validators.required],
      collegeId:[]
    });
  }

 onAddVendor(): void {
  if (this.vendorForm.invalid) {
    this.resultMessage = 'Please fill in all required fields correctly.';
    return;
  }

  const newVendor: VendorDetails = this.vendorForm.value;
  const formValue=this.vendorForm.value;
  if (formValue.collegeId && typeof formValue.collegeId ==='string'){
      formValue.collegeId={collegeId:formValue.collegeId};
  }

  this.vendorservice.addNewVendor(newVendor).subscribe({ 
    next: (response: string) => {
      this.resultMessage = response || 'Vendor added successfully!';
      this.vendorForm.reset();
    },
    error: (error) => {
      console.error('Error adding vendor:', error);
      console.log(error);
      this.resultMessage = 'Failed to add vendor. Please try again.';
    }
  });

}

}
