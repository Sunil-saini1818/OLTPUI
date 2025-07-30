import { Component, OnInit } from '@angular/core';

import { VisitorRecord } from '../../models/visitor-record';  // Correct import
import { EnquiryService } from '../../services/enquiry.service';


@Component({
  selector: 'app-visitor-list',
  templateUrl: './visitor-list.component.html',
  styleUrls: ['./visitor-list.component.css']
})
export class VisitorListComponent implements OnInit {
  visitors: VisitorRecord[] = [];
  errorMsg = '';
  loading = false;

  constructor(private registerationService: EnquiryService) {}

  ngOnInit(): void {
    this.fetchVisitors();
  }

  fetchVisitors() {
    this.loading = true;
    this.registerationService.getAllVisitors().subscribe({
      next: (data) => {
        this.visitors = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMsg = 'Failed to load visitor data.';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
