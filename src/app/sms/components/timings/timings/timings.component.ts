import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TimingsService } from 'src/app/sms/services/timings/timings.service';

@Component({
  selector: 'app-timings',
  templateUrl: './timings.component.html',
  styleUrls: ['./timings.component.css'],
  providers: [DatePipe]
})
export class TimingsComponent {
  category: string = '';
  date: string = '';
  dataSource: any[] = [];
  currentTable: string = '';
  errorMessage: string = '';

  // Use column IDs that match matColumnDef
  displayedColumnsStudent = ['serialNo', 'entranceTime', 'exitTime', 'studentId'];
  displayedColumnsStaff = ['serialNo', 'entranceTime', 'exitTime', 'staffId'];

  displayedColumnsVisitor = [
    'visitorId', 'firstName', 'lastName', 'sex', 'emailId', 'address',
    'dateTime', 'purpose', 'photo', 'contactNumber'
  ];

  constructor(
    private timingsService: TimingsService,
    private datePipe: DatePipe
  ) {}

  onSubmit() {
    const formattedDate = this.datePipe.transform(this.date, 'yyyy-MM-dd');
    this.errorMessage = '';

    if (this.category && formattedDate) {
      this.timingsService.getDetails(this.category, formattedDate).subscribe({
        next: (data) => {
          if (data && Array.isArray(data) && data.length > 0) {
            this.dataSource = data;
            this.currentTable = this.category;
            console.log('✅ API data received:', data);
          } else {
            console.log('❌ No data or invalid format');
            this.dataSource = [];
            this.errorMessage = 'No records found.';
          }
        },
        error: (error) => {
          console.error('❌ Error fetching timing details:', error);
          this.dataSource = [];
          this.errorMessage = 'Invalid response from server or server error.';
        }
      });
    } else {
      this.errorMessage = 'Please select both category and date.';
    }
  }
}
 