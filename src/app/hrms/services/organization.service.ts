import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrganisationService {
  private readonly baseUrl = 'http://localhost:8090/organization'; // change if needed

  constructor(private http: HttpClient) {}

  // 🔹 POST: Add department (using @RequestParam)
  addDepartment(deptName: string, groupId: string, empID: string): Observable<string> {
    const params = new HttpParams()
      .set('deptName', deptName)
      .set('groupId', groupId)
      .set('empID', empID);

    return this.http.post(`${this.baseUrl}/department/add`, null, {
      params,
      responseType: 'text' // because Spring returns a plain String
    });
  }
}
