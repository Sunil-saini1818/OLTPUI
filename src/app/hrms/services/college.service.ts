import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface College {
  collegeId: string;
}

@Injectable({
  providedIn: 'root'
})
export class CollegeService {
  private readonly apiUrl = 'http://localhost:8090/employee/group/college';

  constructor(private http: HttpClient) {}

  getAllColleges(): Observable<College[]> {
    return this.http.get<College[]>(this.apiUrl);
  }
}
