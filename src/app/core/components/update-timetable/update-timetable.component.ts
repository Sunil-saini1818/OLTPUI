// update-timetable.component.ts
import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { TimetableService } from '../../services/timetable.service';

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

  constructor(private service: TimetableService) {}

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
      this.t1 = data.t1 || null;
      this.t1time = data.t1time || '';
      this.t2 = data.t2 || null;
      this.t2time = data.t2time || '';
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
    this.service.selectDay(day, index).subscribe(() => {
      this.loadData();  // Refresh data to reflect session changes (t1/t2)
    });
  }

  swap(): void {
    if (confirm('Are You Confirm To Swap')) {
      this.service.swap().subscribe(() => {
        this.loadData();  // Refresh data after swap
        // If full page reload is required per user note: window.location.reload();
      });
    }
  }

  clearT1(): void {
    this.service.clearT1().subscribe(() => {
      this.loadData();
    });
  }

  clearT2(): void {
    this.service.clearT2().subscribe(() => {
      this.loadData();
    });
  }
}