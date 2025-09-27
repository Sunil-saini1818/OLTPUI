import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TimetableService } from '../../services/timetable.service';

interface RoomId {
  roomId: number;
  roomNo: string;
  floorNum: number;
}

interface BatchSemId {
  batchSemId: number;
}

interface SectionId {
  sectionId: number;
  section: string;
}

interface FacultyId {
  empId: string;
}

interface SubjectId {
  collegeCourseId: string;
}

interface CollegeId {
  collegeId: string;
}

interface TimetableEntry {
  lectureId: number;
  dayOfWeek: number;
  startTime: string | null;
  endTime: string | null;
  counter: number;
  status: string | null;
  roomId: RoomId;
  batchSemId: BatchSemId | null;
  sectionId: SectionId | null;
  facultyId: FacultyId | null;
  subjectId: SubjectId | null;
  groupName: string | null;
  collegeId: CollegeId | null;
}
@Component({
  selector: 'app-remove-timetable',
  templateUrl: './remove-timetable.component.html',
  styleUrls: ['./remove-timetable.component.css']
})
export class RemoveTimetableComponent implements OnInit {
  ltime: string[] = [];
  mondayList: TimetableEntry[] = [];
  tuesdayList: TimetableEntry[] = [];
  wednesdayList: TimetableEntry[] = [];
  thursdayList: TimetableEntry[] = [];
  fridayList: TimetableEntry[] = [];
  saturdayList: TimetableEntry[] = [];

  msg: string = '';

  facultyNames: Map<string, string> = new Map();
  subjectNames: Map<string, string> = new Map();
  subjects: any[] = [];

  constructor(private timetableService: TimetableService) {}

  ngOnInit(): void {
    this.loadFaculties();
    this.loadSubjects();
    this.loadTimetable();
  }

  loadFaculties(): void {
    this.timetableService.getFaculties().subscribe(data => {
      data.forEach((f: any) => this.facultyNames.set(f.facultyId, f.facultyName));
    });
  }

  loadSubjects(): void {
    this.timetableService.getSubjects(7).subscribe(data => {
      this.subjects = data;
      data.forEach((s: any) => this.subjectNames.set(s.value, s.label));
    });
  }

  loadTimetable(): void {
    this.timetableService.getTimetable().subscribe(data => {
      this.mondayList = data.mondaylist;
      this.tuesdayList = data.tuesdaylist;
      this.wednesdayList = data.wednesdaylist;
      this.thursdayList = data.thursdaylist;
      this.fridayList = data.fridaylist;
      this.saturdayList = data.saturdaylist;

      const timeSet = new Set<string>();
      [this.mondayList, this.tuesdayList, this.wednesdayList, this.thursdayList, this.fridayList, this.saturdayList].forEach(list => {
        list.forEach((e: TimetableEntry) => {
          if (e.startTime && e.endTime) {
            timeSet.add(`${e.startTime}-${e.endTime}`);
          }
        });
      });
      this.ltime = Array.from(timeSet).sort((a, b) => {
        const startA = a.split('-')[0];
        const startB = b.split('-')[0];
        return startA.localeCompare(startB);
      });
    });
  }

  remove(day: string, time: string): void {
    const [start, end] = time.split('-');
    let dayList: TimetableEntry[];
    let removeFn: (row: number) => Observable<string>;

    switch (day) {
      case 'monday':
        dayList = this.mondayList;
        removeFn = this.timetableService.removeMonday.bind(this.timetableService);
        break;
      case 'tuesday':
        dayList = this.tuesdayList;
        removeFn = this.timetableService.removeTuesday.bind(this.timetableService);
        break;
      case 'wednesday':
        dayList = this.wednesdayList;
        removeFn = this.timetableService.removeWednesday.bind(this.timetableService);
        break;
      case 'thursday':
        dayList = this.thursdayList;
        removeFn = this.timetableService.removeThursday.bind(this.timetableService);
        break;
      case 'friday':
        dayList = this.fridayList;
        removeFn = this.timetableService.removeFriday.bind(this.timetableService);
        break;
      case 'saturday':
        dayList = this.saturdayList;
        removeFn = this.timetableService.removeSaturday.bind(this.timetableService);
        break;
      default:
        return;
    }

    const index = dayList.findIndex(e => e.startTime === start && e.endTime === end);
    if (index !== -1) {
      removeFn(index).subscribe(response => {
        this.msg = response;
        if (response.includes('SUCCESSFULLY')) {
          this.loadTimetable();
        }
      }, error => {
        this.msg = 'ERROR';
      });
    }
  }

  submit(): void {
    this.timetableService.submitRemove().subscribe(response => {
      this.msg = response;
    }, error => {
      this.msg = 'ERROR';
    });
  }

  getEntryForTimeAndDay(time: string, dayList: TimetableEntry[]): string {
    const [start, end] = time.split('-');
    const entry = dayList.find(e => e.startTime === start && e.endTime === end);
    if (!entry || entry.roomId.roomNo === 'L' || !entry.subjectId || !entry.subjectId.collegeCourseId) {
      return 'FREE';
    }
    const courseId = entry.subjectId.collegeCourseId || '';
    const courseName = this.subjectNames.get(courseId) || courseId;
    const empId = entry.facultyId?.empId || '';
    const firstName = this.facultyNames.get(empId) || empId;
    const roomNo = entry.roomId.roomNo || '';
    return `${courseName}<br>${firstName}<br>${roomNo}`;
  }
}