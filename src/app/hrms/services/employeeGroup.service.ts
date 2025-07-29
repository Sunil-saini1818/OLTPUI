import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EmployeeGroup {
  groupId: string;
  groupName: string;
  groupHeadId: string | null;
  noOfDepartment: number;
  noOfWorkers: number;
  collegeId: string; // 👈 include this if you're sending collegeId string only
}

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private readonly baseUrl = 'http://localhost:8090/employee/group';

  constructor(private http: HttpClient) {}

  getAllGroups(): Observable<EmployeeGroup[]> {
    return this.http.get<EmployeeGroup[]>(`${this.baseUrl}/groupDetails`);
  }

  addGroup(group: EmployeeGroup): Observable<string> {
    return this.http.post(`${this.baseUrl}/add`, group, { responseType: 'text' });
  }
}
