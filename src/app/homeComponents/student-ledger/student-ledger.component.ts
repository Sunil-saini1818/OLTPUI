import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CountAttendance, StudentLedger } from 'src/app/homeInterfaces/Student-Ledger-model';
import { RegisterSystemService } from 'src/app/homeServices/register-system.service';

@Component({
  selector: 'app-student-ledger',
  templateUrl: './student-ledger.component.html',
  styleUrls: ['./student-ledger.component.css']
})
export class StudentLedgerComponent {
    userId: string | null = null;
  ledger: StudentLedger | null = null;
  attendance: CountAttendance[] | null = null;
  constructor(private route: ActivatedRoute,private studentLedgerService: RegisterSystemService) {}

 ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.userId = params.get('userId');
      if (this.userId) {
        // Fetch ledger data
        this.studentLedgerService.getStudentLedger(this.userId)
          .subscribe({
            next: (data) => {
              this.ledger = data;
            },
            error: (err) => {
              console.error('Error fetching ledger:', err);
            }
          });

        // Fetch attendance data
        this.studentLedgerService.getAttendance(this.userId)
          .subscribe({
            next: (data) => {
              this.attendance = data.listca; // Store only the listca array
            },
            error: (err) => {
              console.error('Error fetching attendance:', err);
            }
          });
      } else {
        console.error('No userId provided in query parameters');
      }
    });
  }
}
