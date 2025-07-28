import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AwardMark {
  id: number;
  marks: number;
}

@Injectable({
  providedIn: 'root',
})
export class AwardMarksService {
  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) {}

  updateMarks(marksList: AwardMark[], templateID: number): Observable<string> {
    const params = new HttpParams().set('s', templateID.toString());
    // Using PUT as you mentioned update endpoint
    return this.http.put<string>(`${this.baseUrl}/updateMarks`, marksList, { params });
  }
}
