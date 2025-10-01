// update-timetable.component.ts
import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { TimetableService } from '../../services/timetable.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Lecture {
  lectureId: number;
  dayOfWeek: number;
  startTime: string | null;
  endTime: string | null;
  counter: number;
  status: string | null;
  roomId: {
    roomId: number;
    roomNo: string;
    floorNum: number;
  };
  batchSemId: { batchSemId: number } | null;
  sectionId: { sectionId: number; section: string } | null;
  facultyId: { empId: string | null };
  subjectId: { collegeCourseId: string | null };
  groupName: string | null;
  collegeId: { collegeId: string | null } | null;
}

interface TimetableRow {
  time: string;
  monday: Lecture | null;
  tuesday: Lecture | null;
  wednesday: Lecture | null;
  thursday: Lecture | null;
  friday: Lecture | null;
  saturday: Lecture | null;
}

@Component({
  selector: 'app-update-timetable',
  templateUrl: './update-timetable.component.html',
  styleUrls: ['./update-timetable.component.css']
})
export class UpdateTimetableComponent implements OnInit {
  ltime: string[] = [];
  mondaylist: Lecture[] = [];
  tuesdaylist: Lecture[] = [];
  wednesdaylist: Lecture[] = [];
  thursdaylist: Lecture[] = [];
  fridaylist: Lecture[] = [];
  saturdaylist: Lecture[] = [];
  msg: string = '';
  t1: Lecture | null = null;
  t1time: string = '';
  t2: Lecture | null = null;
  t2time: string = '';

  dataSource: MatTableDataSource<TimetableRow> = new MatTableDataSource<TimetableRow>([]);
  displayedColumns: string[] = ['time', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  constructor(private service: TimetableService,private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.service.getPreviousTimetable().subscribe(data => {
      this.ltime = data.ltime || [];
      this.mondaylist = data.mondaylist || [];
      this.tuesdaylist = data.tuesdaylist || [];
      this.wednesdaylist = data.wednesdaylist || [];
      this.thursdaylist = data.thursdaylist || [];
      this.fridaylist = data.fridaylist || [];
      this.saturdaylist = data.saturdaylist || [];
      // Assume backend includes these in the response JSON for display purposes
      // this.t1 = data.t1 || null;
      // this.t1time = data.t1time || '';
      // this.t2 = data.t2 || null;
      // this.t2time = data.t2time || '';
      this.msg = data.msg || '';

      const rows: TimetableRow[] = this.ltime.map((time, index) => ({
        time,
        monday: this.mondaylist[index] || null,
        tuesday: this.tuesdaylist[index] || null,
        wednesday: this.wednesdaylist[index] || null,
        thursday: this.thursdaylist[index] || null,
        friday: this.fridaylist[index] || null,
        saturday: this.saturdaylist[index] || null
      }));
      this.dataSource.data = rows;
      
      
    });
  }

  select(day: string, index: number): void {
  // Get the selected row from dataSource
  const row = this.dataSource.data[index];
  if (!row) return;

  // Get the lecture for the selected day
  const selectedLecture = row[day as keyof TimetableRow] as Lecture | null;

  if (!selectedLecture) {
    // No lecture in this cell, ignore or maybe clear selection?
    return;
  }

  const selectedTime = row.time;

  // Assign to t1 if empty, else to t2 (if the same lecture is selected, maybe clear)
  if (!this.t1 || (this.t1 && this.t2)) {
    // If both t1 and t2 are selected, reset and set t1 to new selection
    this.t1 = selectedLecture;
    this.t1time = selectedTime;
    this.t2 = null;
    this.t2time = '';
  } else if (!this.t2) {
    // t1 selected, assign t2
    // Optional: prevent selecting the same lecture twice
    if (this.t1.lectureId === selectedLecture.lectureId) {
      // Same lecture selected, maybe ignore or reset t2
      return;
    }
    this.t2 = selectedLecture;
    this.t2time = selectedTime;
  }
  this.service.selectDay(day, index).subscribe({});
}


  swap(): void {
  if (confirm('Are You Sure You Want To Swap?')) {
    this.service.swap().subscribe({
      next: (res) => {
        this.snackBar.open(res, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['snackbar-success']
        });

        this.clearT1();
        this.clearT2();

        setTimeout(() => {
          window.location.reload();
        }, 500);
      },
      error: (err) => {
        console.error('Swap failed', err);
        this.snackBar.open('Swap failed. Please try again.', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['snackbar-error']
        });
      }
    });
  }
}




 clearT1(): void {
  // clear immediately in UI
  this.t1 = null;
  this.t1time = '';

  this.service.clearT1().subscribe(() => {
    this.loadData(); // reload after clearing
  });
}

clearT2(): void {
  // clear immediately in UI
  this.t2 = null;
  this.t2time = '';

  this.service.clearT2().subscribe(() => {
    this.loadData(); // reload after clearing
  });
}



}