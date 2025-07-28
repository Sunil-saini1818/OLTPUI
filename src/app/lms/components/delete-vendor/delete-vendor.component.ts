import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VendorService,VendorDetails } from '../../services/vendor.service';

@Component({
  selector: 'app-delete-vendor',
  templateUrl: './delete-vendor.component.html',
  styleUrls: ['./delete-vendor.component.css']
})
export class DeleteVendorComponent {
  searchForm: FormGroup;
  vendorList: VendorDetails[] = [];
  collegeId : string = 'skit'; // Replace with actual logic to get collegeId if needed
  isLoading = false;

  constructor(private fb: FormBuilder, private vendorService: VendorService) {
    this.searchForm = this.fb.group({
      vendorId: ['', Validators.required]
    }); 
  }

  onSubmit() {
    if (this.searchForm.valid) {
      const vendorId = this.searchForm.value.vendorId;
      this.isLoading = true;
      this.vendorService.getVendor(vendorId, this.collegeId).subscribe({
        next: (vendor) => {
          this.vendorList = [vendor];
          this.isLoading = false;
        },
        error: () => {
          this.vendorList = [];
          this.isLoading = false;
        }
      });
    }
  }

  deleteVendor(vendor: VendorDetails) {
    this.vendorService.deleteVendor(vendor).subscribe({
      next: () => {
        this.vendorList = this.vendorList.filter(v => v.vendorId !== vendor.vendorId);
      },
      error: (err) => console.error('Delete failed', err)
    });
  }
}
