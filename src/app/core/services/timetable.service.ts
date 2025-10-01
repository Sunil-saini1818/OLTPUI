import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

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

interface Subject {
  label: string;
  value: string;
}

interface TimeTableAddDTO {
  ltime: string[];
  Mondaylist: any[]; // Use TimetableEntry[] if defined
  Tuesdaylist: any[];
  Wednesdaylist: any[];
  Thursdaylist: any[];
  Fridaylist: any[];
  Saturdaylist: any[];
}

export interface Branch {
  branchId: string;
  branchName: string;
}

export interface Program {
  programId: string;
  programName: string;
}

export interface Semester {
  semesterId: string;
  semesterNumber: string;
}

export interface Section {
  sectionId: string;
  sectionName: string;
}

export interface Group {
  groupId: string;
  groupLabel: string;
}

@Injectable({
  providedIn: 'root'
})
export class TimetableService {

  constructor(private http: HttpClient) {}

  getBranches(): Observable<Branch[]> {
    return this.http.get<Branch[]>(`${baseUrl}/selectBranch`, { withCredentials: true });
  }

  getPrograms(branchId: string): Observable<Program[]> {
    return this.http.get<Program[]>(`${baseUrl}/selectProgram?branchId=${branchId}`, { withCredentials: true });
  }

  getSemesters(programId: string): Observable<Semester[]> {
    return this.http.get<Semester[]>(`${baseUrl}/selectsem?ProgramId=${programId}`, { withCredentials: true });
  }

  getSections(semesterId: string): Observable<Section[]> {
    return this.http.get<Section[]>(`${baseUrl}/setSelectsection?semesterId=${semesterId}`, { withCredentials: true });
  }

  getGroups(sectionId: string): Observable<Group[]> {
    return this.http.get<Group[]>(`${baseUrl}/setSelectgroup?sectionId=${sectionId}`, { withCredentials: true });
  }

  submitTimetable(groupId: string): Observable<any> {
    return this.http.post(`${baseUrl}/submitTimetablegeneration?groupId=${groupId}`, {}, { withCredentials: true ,responseType: 'text'});
  }

  getMsgt(Day: string, sDate: string, eDate: string): Observable<string> {
    return this.http.get<string>(`${baseUrl}/getMsgt?Day=${Day}&sDate=${sDate}&eDate=${eDate}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  getMsgf(): Observable<string> {
    return this.http.get<string>(`${baseUrl}/getMsgf`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  getMsgr(Day: string): Observable<string> {
    return this.http.get<string>(`${baseUrl}/getMsgr?Day=${Day}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  getFaculties(): Observable<Faculty[]> {
    return this.http.get<Faculty[]>(`${baseUrl}/selectFaculty`, { withCredentials: true });
  }

  getBlocks(facultyId: string): Observable<Block[]> {
    return this.http.get<Block[]>(`${baseUrl}/selectBlock?facultyId=${facultyId}`, { withCredentials: true });
  }

  getFloors(blockId: number): Observable<Floor[]> {
    return this.http.get<Floor[]>(`${baseUrl}/selectFloor?blockId=${blockId}`, { withCredentials: true });
  }

  getRooms(floorNo: number): Observable<Room[]> {
    return this.http.get<Room[]>(`${baseUrl}/selectRoom?floorNo=${floorNo}`, { withCredentials: true });
  }

  getSubjects(roomId: number): Observable<Subject[]> {
    return this.http.get<Subject[]>(`${baseUrl}/selectSubject?roomId=${roomId}`, { withCredentials: true });
  }

  addToTimetable(subjectId:string): Observable<TimeTableAddDTO> {
    return this.http.get<TimeTableAddDTO>(`${baseUrl}/add?subjectId=${subjectId}`, { withCredentials: true });
  }

  createTimetable(): Observable<string> {
    return this.http.post<string>(`${baseUrl}/createTimeTable`, {}, { withCredentials: true ,responseType: 'text' as 'json'});
  }

  getTimetable(): Observable<any> {
    return this.http.get<any>(`${baseUrl}/getTimeTable`, { withCredentials: true });
  }

  removeMonday(row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/monday/action?row=${row}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  removeTuesday(row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/tuesday/action?row=${row}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  removeWednesday(row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/wednesday/action?row=${row}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  removeThursday(row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/thursday/action?row=${row}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  removeFriday(row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/friday/action?row=${row}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  removeSaturday(row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/saturday/action?row=${row}`, { withCredentials: true, responseType: 'text' as 'json' });
  }

  submitRemove(): Observable<string> {
    return this.http.get<string>(`${baseUrl}/removeTimeTable`, { withCredentials: true, responseType: 'text' as 'json' });
  }
  getPreviousTimetable(): Observable<any> {
    return this.http.get<any>(`${baseUrl}/getpreviousTimeTable`,{ withCredentials: true});
  }

  selectDay(day: string, row: number): Observable<string> {
    return this.http.get<string>(`${baseUrl}/${day}/update`, {withCredentials: true,
      params: { row: row.toString() }
    });
  }

  swap(): Observable<string> {
   return this.http.post(`${baseUrl}/swap`, null, {
    responseType: 'text', // <-- expect plain text from backend
    withCredentials: true
  });}

  clearT1(): Observable<string> {
    return this.http.post<string>(`${baseUrl}/clearT1`, {withCredentials: true});  // Assume endpoint exists based on JSF logic
  }

  clearT2(): Observable<string> {
    return this.http.post<string>(`${baseUrl}/clearT2`, {withCredentials: true});  // Assume endpoint exists based on JSF logic
  }
}
