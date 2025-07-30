import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EnquiryRecord } from '../../models/enquiry-record';
import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-enquiry',
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.css']
})
export class EnquiryComponent implements OnInit {
  enquiry: EnquiryRecord | null = null;

  enquiryBundle = {
    heading2: 'Enquiry Details',
    Eid: 'Enquiry ID',
    Etype: 'Enquiry Type',
    Edesc: 'Description',
    edate: 'Enquiry Date',
    Eaction: 'Action Taken',
    college: 'College',
    univ: 'University',
    forward: 'Forwarded To'
  };

  constructor(
    private regService: EnquiryService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const enquiryId = this.route.snapshot.paramMap.get('id');
    if (enquiryId) {
      this.regService.getEnquiryById(enquiryId).subscribe({
        next: (data) => this.enquiry = data,
        error: (err) => console.error('Failed to load enquiry', err)
      });
    }
  }

  goHome(): void {
    console.log('Navigating to home...');
    // Implement navigation here
  }

  goBack(): void {
    console.log('Navigating back...');
    // Implement navigation here
  }
}
