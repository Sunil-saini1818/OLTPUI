import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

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
}
