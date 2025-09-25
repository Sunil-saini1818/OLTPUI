import { Component, OnInit } from '@angular/core';
import { TimetableService } from '../../services/timetable.service';

interface TimetableEntry {
  startTime: string; // Assuming string for simplicity, e.g., 'HH:mm'
  endTime: string;
  dayOfWeek: number;
  facultyId: { empId: string; firstName?: string };
  roomId: { roomId: number; roomNo: string };
  subjectId: { collegeCourseId: string; courseId: { courseName: string } };
  // Add other fields as needed based on backend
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

  constructor(private timetableService: TimetableService) {}

  ngOnInit(): void {
    this.loadFaculties();
  }

  loadFaculties(): void {
    this.timetableService.getFaculties().subscribe(data => {
      this.faculties = data;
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
      });
    }
  }

  onTimeOrDayChange(): void {
    if (this.startTime && this.endTime && this.selectedDay) {
      // Call getMsgt when time or day changes
      this.checkMsgt();
    }
  }

  // loadSubjects(): void {
  //   this.timetableService.getSubjects(7).subscribe(data => {
  //     this.subjects = data;
  //   });
  // }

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
        // Reset messages after add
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
    this.ltime = dto.ltime;
    this.mondayList = dto.Mondaylist;
    this.tuesdayList = dto.Tuesdaylist;
    this.wednesdayList = dto.Wednesdaylist;
    this.thursdayList = dto.Thursdaylist;
    this.fridayList = dto.Fridaylist;
    this.saturdayList = dto.Saturdaylist;
  }

  // Helper to get entry for a time slot and day
  getEntryForTimeAndDay(time: string, dayList: TimetableEntry[]): string {
    const [start, end] = time.split('--');
    const entry = dayList.find(e => e.startTime === start && e.endTime === end);
    if (entry) {
      if (entry.subjectId.courseId.courseName === 'FREE') {
        return 'FREE';
      }
      return `${entry.subjectId.courseId.courseName}<br>${entry.facultyId.firstName}<br>${entry.roomId.roomNo}`;
    }
    return '';
  }
}