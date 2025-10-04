import { Component, OnInit } from '@angular/core';
import { UpdateSubjectAttendanceService } from '../../services/update-subject-attendance.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-update-subject-attendance',
  templateUrl: './update-subject-attendance.component.html',
  styleUrls: ['./update-subject-attendance.component.css']
})
export class UpdateSubjectAttendanceComponent implements OnInit {
  timetable: any[] = [];
  selectedLecture: any | null = null;
  faculties: any[] = [];
  blocks: any[] = [];
  floors: any[] = [];
  rooms: any[] = [];
  originalBlockName: string = '';
  msg: string = '';
  form: FormGroup;

  constructor(private service: UpdateSubjectAttendanceService) {
    this.form = new FormGroup({
      day: new FormControl('', Validators.required),
      startTime: new FormControl('', Validators.required),
      endTime: new FormControl('', Validators.required),
      facultyId: new FormControl('', Validators.required),
      blockId: new FormControl('', Validators.required),
      floorNo: new FormControl('', Validators.required),
      roomId: new FormControl('', Validators.required)
    });
  }

  ngOnInit(): void {
    this.service.getFaculties().subscribe(faculties => this.faculties = faculties);
    this.service.getTimetable().subscribe(data => this.timetable = data);

    this.form.get('facultyId')?.valueChanges.subscribe(val => {
      if (val) this.service.getBlocks(val).subscribe(blocks => this.blocks = blocks);
    });

    this.form.get('blockId')?.valueChanges.subscribe(val => {
      if (val) this.service.getFloors(val).subscribe(floors => this.floors = floors);
    });

    this.form.get('floorNo')?.valueChanges.subscribe(val => {
      if (val) this.service.getRooms(val).subscribe(rooms => this.rooms = rooms);
    });
  }

  selectLecture(lecture: any): void {
    this.selectedLecture = lecture;
    this.msg = '';
    this.form.reset();
    this.blocks = [];
    this.floors = [];
    this.rooms = [];
  }

  async preselectBlockFloorRoom() {
    if (!this.selectedLecture) return;
    const originalFloor = this.selectedLecture.roomId.floorNum;
    const originalRoom = this.selectedLecture.roomId.roomId;

    for (const block of this.blocks) {
      try {
        const floors = await firstValueFrom(this.service.getFloors(block.blockId));
        const matchingFloor = floors.find(f => f.floorNo === originalFloor);
        if (matchingFloor) {
          const rooms = await firstValueFrom(this.service.getRooms(originalFloor));
          const matchingRoom = rooms.find(r => r.roomId === originalRoom);
          if (matchingRoom) {
            this.originalBlockName = block.blockName;
            this.form.patchValue({ blockId: block.blockId, floorNo: originalFloor, roomId: originalRoom });
            this.floors = floors;
            this.rooms = rooms;
            break;
          }
        }
      } catch (e) {
        console.error(e);
      }
    }
  }

  update(): void {
    if (this.form.valid && this.selectedLecture) {
      const values = {
        sDate: this.form.value.startTime,
        eDate: this.form.value.endTime,
        facultyId: this.form.value.facultyId,
        RoomId: this.form.value.roomId,
        Day: this.form.value.day
      };
      this.service.update(values).subscribe(msg => {
        this.msg = msg;
        this.service.getTimetable().subscribe(data => this.timetable = data);
      }, () => {
        this.msg = 'Update failed.';
      });
    } else {
      this.msg = 'Please fill all required fields.';
    }
  }

  checkClash(): void {
    if (this.form.valid && this.selectedLecture) {
      const clashCheckData = {
        sDate: this.form.value.startTime,
        eDate: this.form.value.endTime,
        facultyId: this.form.value.facultyId,
        RoomId: this.form.value.roomId,
        Day: this.form.value.day
      };
      // this.service.checkClash(clashCheckData).subscribe(
      //   result => this.msg = result,
      //   () => this.msg = 'Error checking clash.'
      // );
    } else {
      this.msg = 'Please complete the form before checking clash.';
    }
  }
}
