import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { RegistrationService, Enquiry } from '../../services/registration.service';

@Component({
  selector: 'app-enquiry-list',
  templateUrl: './enquiry-list.component.html',
  styleUrls: ['./enquiry-list.component.css']
})
export class EnquiryListComponent implements OnInit {
  displayedColumns: string[] = ['enqid', 'enqdescrip', 'enqdate', 'enqact', 'enqvist'];
  dataSource = new MatTableDataSource<Enquiry>();

  constructor(private registrationService: RegistrationService) {}

  ngOnInit(): void {
    this.loadEnquiries();
  }

  loadEnquiries(): void {
    this.registrationService.getEnquiries().subscribe(
      (data: Enquiry[]) => {
        // Map the backend data fields to frontend fields
        const transformedData = data.map(item => ({
          id: item.id || item.enquiryId,
          description: item.description || item.enquiryDesc,
          date: item.date || item.enquiryDate,
          action: item.action || item.enquiryAction,
          visitorId: item.visitorId
        }));
        this.dataSource.data = transformedData;
      },
      error => {
        console.error('Error loading enquiry data', error);
      }
    );
  }
}
