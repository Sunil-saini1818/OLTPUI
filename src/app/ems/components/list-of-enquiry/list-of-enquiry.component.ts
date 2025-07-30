import { Component } from '@angular/core';
import { EnquiryRecord } from '../../models/enquiry-record';
import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-list-of-enquiry',
  templateUrl: './list-of-enquiry.component.html',
  styleUrls: ['./list-of-enquiry.component.css']
})
export class ListOfEnquiryComponent {
  enquiries: EnquiryRecord[] = [];
  
    constructor(private registerationService: EnquiryService) {}
  
    ngOnInit(): void {
      this.loadEnquiries();
    }
  
    loadEnquiries(): void {
      this.registerationService.getAllEnquiries().subscribe({
        next: (data) => this.enquiries = data,
        error: (err) => console.error('Error loading enquiries', err)
      });
    }
  
    goBack(): void {
      history.back();
    }
}
