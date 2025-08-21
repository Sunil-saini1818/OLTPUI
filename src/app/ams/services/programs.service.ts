import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { CollegePrograms } from '../models/college-programs';
import { Branch, CollegeBranch } from '../models/college-branch';

@Injectable({
  providedIn: 'root',
})
export class ProgramsService {

  constructor(private http: HttpClient) {}

   getCollegeProgramsByBranch(collegeId: string): Observable<CollegePrograms[]> {
    return this.http.get<CollegePrograms[]>(`${baseUrl}/admin/collegeProgramsByBranch/${collegeId}`);
  }

   getCollegeBranchesByCollegeId(collegeId: string): Observable<CollegeBranch[]> {
    return this.http.get<CollegeBranch[]>(`${baseUrl}/admin/collegeBranch/${collegeId}`);
  }

    createBranch(branch: CollegeBranch): Observable<string> {
    return this.http.post(`${baseUrl}/ams/create-branch`, branch, { responseType: 'text' });
  }

  getBranchList(): Observable<Branch[]> {
    return this.http.get<Branch[]>(`${baseUrl}/core/collegeProgramRequest/getBranches`);

    
  }
}
