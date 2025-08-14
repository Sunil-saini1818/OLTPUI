import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { CollegePrograms } from '../models/college-programs';

@Injectable({
  providedIn: 'root',
})
export class ProgramsService {

  constructor(private http: HttpClient) {}

   getCollegeProgramsByBranch(collegeId: string): Observable<CollegePrograms[]> {
    return this.http.get<CollegePrograms[]>(`${baseUrl}/admin/collegeProgramsByBranch/${collegeId}`);
  }
}
