import { Component, OnInit } from '@angular/core';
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
  selector: 'app-timetable-xgenerator',
  templateUrl: './timetable-xgenerator.component.html',
  styleUrls: ['./timetable-xgenerator.component.css']
})
export class TimetableXGeneratorComponent implements OnInit {
  faculties: any[] = [];
  blocks: any[] = [];
  floors: any[] = [];
  rooms: any[] = [];
  subjects: any[] = [];

  selectedFacultyId: string = '';
  selectedBlockId: number | null = null;
  selectedFloorNo: number | null = null;
  selectedRoomId: number | null = null;
  selectedSubjectId: string = '';
  selectedDay: number = 1; // Default to Monday
  startTime: string = ''; // e.g., '09:00'
  endTime: string = ''; // e.g., '10:00'

  msgt: string = '';
  msgf: string = '';
  msgr: string = '';

  // For displaying the timetable
  ltime: string[] = [];
  mondayList: TimetableEntry[] = [];
  tuesdayList: TimetableEntry[] = [];
  wednesdayList: TimetableEntry[] = [];
  thursdayList: TimetableEntry[] = [];
  fridayList: TimetableEntry[] = [];
  saturdayList: TimetableEntry[] = [];

  // Days for selection
  days = [
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' }
  ];

  facultyNames: Map<string, string> = new Map();
  subjectNames: Map<string, string> = new Map();

  constructor(private timetableService: TimetableService) {}

  ngOnInit(): void {
    this.loadFaculties();
  }

  loadFaculties(): void {
    this.timetableService.getFaculties().subscribe(data => {
      this.faculties = data;
      data.forEach((f: any) => this.facultyNames.set(f.facultyId, f.facultyName));
    });
  }

  onFacultyChange(): void {
    if (this.selectedFacultyId) {
      this.timetableService.getBlocks(this.selectedFacultyId).subscribe(data => {
        this.blocks = data;
        this.selectedBlockId = null;
        this.floors = [];
        this.rooms = [];
      });
      // Call getMsgf after faculty selection
      this.checkMsgf();
    }
  }

  onBlockChange(): void {
    if (this.selectedBlockId) {
      this.timetableService.getFloors(this.selectedBlockId).subscribe(data => {
        this.floors = data;
        this.selectedFloorNo = null;
        this.rooms = [];
      });
    }
  }

  onFloorChange(): void {
    if (this.selectedFloorNo !== null) {
      this.timetableService.getRooms(this.selectedFloorNo).subscribe(data => {
        this.rooms = data;
      });
    }
  }

  onRoomChange(): void {
    if (this.selectedRoomId !== null) {
      // Call getMsgr after room selection
      this.checkMsgr();
      this.timetableService.getSubjects(this.selectedRoomId).subscribe(data => {
        this.subjects = data;
        data.forEach((s: any) => this.subjectNames.set(s.value, s.label));
      });
    }
  }

  onTimeOrDayChange(): void {
    if (this.startTime && this.endTime && this.selectedDay) {
      // Call getMsgt when time or day changes
      this.checkMsgt();
    }
  }

  checkMsgt(): void {
    this.timetableService.getMsgt(this.selectedDay.toString(), this.startTime, this.endTime).subscribe(response => {
      this.msgt = response;
    }, error => {
      this.msgt = 'ERROR';
    });
  }

  checkMsgf(): void {
    this.timetableService.getMsgf().subscribe(response => {
      this.msgf = response;
    }, error => {
      this.msgf = 'ERROR';
    });
  }

  checkMsgr(): void {
    this.timetableService.getMsgr(this.selectedDay.toString()).subscribe(response => {
      this.msgr = response;
    }, error => {
      this.msgr = 'ERROR';
    });
  }

  addToTimetable(): void {
    if (this.msgt === 'ALLOWED' && this.msgf === 'ALLOWED' && this.msgr === 'ALLOWED') {
      this.timetableService.addToTimetable(this.selectedSubjectId).subscribe(data => {
        this.updateTimetableDisplay(data);
        // Reset selections and messages after add
        this.selectedFacultyId = '';
        this.selectedBlockId = null;
        this.selectedFloorNo = null;
        this.selectedRoomId = null;
        this.selectedSubjectId = '';
        this.selectedDay = 1;
        this.startTime = '';
        this.endTime = '';
        this.blocks = [];
        this.floors = [];
        this.rooms = [];
        this.subjects = [];
        this.msgt = '';
        this.msgf = '';
        this.msgr = '';
      }, error => {
        alert('Error adding to timetable');
      });
    } else {
      alert('Cannot add: Not all validations passed.');
    }
  }

  submitTimetable(): void {
    this.timetableService.createTimetable().subscribe(response => {
      alert(response); // Or handle success
    }, error => {
      alert('Error: ' + error.message);
    });
  }

  updateTimetableDisplay(dto: any): void {
    this.mondayList = dto.mondaylist.filter((e: TimetableEntry) => e.startTime !== null);
    this.tuesdayList = dto.tuesdaylist.filter((e: TimetableEntry) => e.startTime !== null);
    this.wednesdayList = dto.wednesdaylist.filter((e: TimetableEntry) => e.startTime !== null);
    this.thursdayList = dto.thursdaylist.filter((e: TimetableEntry) => e.startTime !== null);
    this.fridayList = dto.fridaylist.filter((e: TimetableEntry) => e.startTime !== null);
    this.saturdayList = dto.saturdaylist.filter((e: TimetableEntry) => e.startTime !== null);

    const timeSet = new Set<string>();
    [this.mondayList, this.tuesdayList, this.wednesdayList, this.thursdayList, this.fridayList, this.saturdayList].forEach(list => {
      list.forEach((e: TimetableEntry) => {
        if (e.startTime && e.endTime) {
          timeSet.add(`${e.startTime}--${e.endTime}`);
        }
      });
    });
    this.ltime = Array.from(timeSet).sort((a, b) => {
      const startA = a.split('--')[0];
      const startB = b.split('--')[0];
      return startA.localeCompare(startB);
    });
  }

  // Helper to get entry for a time slot and day
  getEntryForTimeAndDay(time: string, dayList: TimetableEntry[]): string {
    const [start, end] = time.split('--');
    const entry = dayList.find(e => e.startTime === start && e.endTime === end);
    if (!entry) {
      return 'FREE';
    }
    const courseId = entry.subjectId?.collegeCourseId || '';
    const courseName = this.subjectNames.get(courseId) || courseId;
    const empId = entry.facultyId?.empId || '';
    const firstName = this.facultyNames.get(empId) || empId;
    const roomNo = entry.roomId?.roomNo || '';
    return `${courseName}<br>${firstName}<br>${roomNo}`;
  }
}