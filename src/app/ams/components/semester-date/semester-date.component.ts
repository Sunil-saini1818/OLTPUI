import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

interface Semester {
  sessionId: {
    programName: string;
    session: string;
  };
  semester: number | string;
}

@Component({
  selector: 'app-college-sem-date',
  templateUrl: './semester-date.component.html',
  styleUrls: ['./semester-date.component.css']
})
export class SemesterDateComponent implements OnInit {

  displayedColumns: string[] = ['programName', 'semester', 'session'];
  dataSource = new MatTableDataSource<Semester>([]);

  ngOnInit(): void {
    // Example data, replace with real data fetching
    const semList: Semester[] = [
      {
        sessionId: { programName: 'B.Tech Computer Science', session: '2023-24' },
        semester: 1
      },
      {
        sessionId: { programName: 'MBA', session: '2023-24' },
        semester: 3
      }
      // Add more semesters as needed
    ];

    this.dataSource.data = semList;
  }

  onRowAction(row: Semester): void {
    console.log('Row action clicked for program:', row.sessionId.programName);
    // Implement your action here
  }
}
