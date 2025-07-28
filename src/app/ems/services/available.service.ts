import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface Survey {
  surveyName: string;
  // add other fields if present
}
@Injectable({
  providedIn: 'root'
})
export class AvailableService {

  // private apiUrl = '/api/survey/surveyList'; // adjust base URL if needed

  constructor(private http: HttpClient) {}

getSurveyList(): Observable<Survey[]> {
  const url = `${baseUrl}/api/survey/surveyList`;
  return this.http.get<Survey[]>(url);
}
}
