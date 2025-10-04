import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

interface Lecture {
  lectureId: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  counter: number;
  status: string;
  roomId: {
    roomId: number;
    roomNo: string;
    floorNum: number;
    blockId: {
              blockId: number,
              blockName: string,
              blockLocation: string,
              noOfFloor: number,
              roomsPerFloor: number,
              carpetArea: number
    };
  };
  batchSemId: {
    batchSemId: number;
  };
  sectionId: {
    sectionId: number;
    section: string;
  };
  facultyId: {
    empId: string;
    firstName: string;
    lastName: string;
    middleName: string;
  };
  subjectId: {
    collegeCourseId: string;
  };
  groupName: string;
  collegeId: {
    collegeId: string;
  };
}

interface Faculty {
  facultyId: string;
  facultyName: string;
}

interface Block {
  blockId: number;
  blockName: string;
}

interface Floor {
  floorNo: number;
  floorName: string;
}

interface Room {
  roomId: number;
  roomNo: string;
}

interface UpdateValues {
  sDate: string;
  eDate: string;
  facultyId: string;
  RoomId: number;
  Day: number;
}

@Injectable({
  providedIn: 'root'
})
export class UpdateSubjectAttendanceService {

  constructor(private http: HttpClient) { }

  getTimetable(): Observable<Lecture[]> {
    return this.http.get<Lecture[]>(`${baseUrl}/updateSubjectAttendance/getTotalTimeTable`,{ withCredentials: true});
  }


  getFaculties(): Observable<Faculty[]> {
    return this.http.get<Faculty[]>(`${baseUrl}/updateSubjectAttendance/selectFaculty`, { withCredentials: true });
  }

  getBlocks(facultyId: string): Observable<Block[]> {
    return this.http.get<Block[]>(`${baseUrl}/updateSubjectAttendance/selectBlock?facultyId=${facultyId}`, { withCredentials: true });
  }

  getFloors(blockId: number): Observable<Floor[]> {
    return this.http.get<Floor[]>(`${baseUrl}/updateSubjectAttendance/selectFloor?blockId=${blockId}`, { withCredentials: true });
  }

  getRooms(floorNo: number): Observable<Room[]> {
    return this.http.get<Room[]>(`${baseUrl}/updateSubjectAttendance/selectRoom?floorNo=${floorNo}`, { withCredentials: true });
  }

  update(values: UpdateValues): Observable<string> {
    return this.http.post<string>(`${baseUrl}/updateSubjectAttendance/update`, values,{ withCredentials: true});
  }
}