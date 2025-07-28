import { Component } from '@angular/core';
import { VisitorTableService } from 'src/app/hms/services/visitor-table.service';

export interface Visitor {
  hostelVisitorId: string;
  id: string;
  firstName: string;
  lastName: string;
  sex: string;
  emailid: string;
  address: string;
  contactNo: string;
  entrydateAndTime: string; // or Date
  exitdateAndTime: string;  // or Date
  purpose: string;
  idType: string;
  visitorType: string;
  roomRequired: string;
  roomStatus: string;
}

@Component({
  selector: 'app-visitor-table',
  templateUrl: './visitor-table.component.html',
  styleUrls: ['./visitor-table.component.css']
})
export class VisitorTableComponent {
  displayedColumns: string[] = [
    'hostelVisitorId', 'id', 'firstName', 'lastName', 'sex', 'emailid',
    'address', 'contactNo', 'entrydateAndTime', 'exitdateAndTime',
    'purpose', 'idType', 'visitorType', 'roomRequired', 'roomStatus'
  ];
  dataSource: Visitor[] = [];

  constructor(private visitorService: VisitorTableService) {}

  ngOnInit(): void {
    this.visitorService.getVisitorTable().subscribe({
      next: (data) => this.dataSource = data,
      error: (err) => console.error('Error loading visitor data:', err)
    });
}
}
