import { Component, OnInit } from '@angular/core';
import { VendorService, VendorDetails } from 'src/app/lms/services/vendor.service';

@Component({
  selector: 'app-vendor-list',
  templateUrl: './vendors.component.html',
  styleUrls: ['./vendors.component.css']
})
export class VendorsComponent implements OnInit {
  vendors: VendorDetails[] = [];
  collegeId: string = '';
  errorMessage: string = '';
  displayedColumns: string[] = ['vendorId', 'authorisedPerson', 'email', 'collegeId'];

  constructor(private vendorService: VendorService) {}

  ngOnInit(): void {}

  fetchVendors(): void {
    if (!this.collegeId) {
      this.errorMessage = 'Please enter a college ID.';
      return;
    }

    this.vendorService.getVendorsList(this.collegeId).subscribe({
      next: (data) => {
        this.vendors = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'No vendors found or server error.';
        this.vendors = [];
      }
    });
  }
}
