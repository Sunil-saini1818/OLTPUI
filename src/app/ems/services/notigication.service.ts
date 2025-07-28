import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface Survey {
  surveyId: number;
  surveyName: string;
  status: string;
}
@Injectable({
  providedIn: 'root'
})
export class NotigicationService {


  constructor(private http: HttpClient) {}

  getSurveysByStatus(status: string): Observable<Survey[]> {
    const params = new HttpParams().set('status', status);
    return this.http.get<Survey[]>(`${baseUrl}/ems/takeSurvey/getSurveysByStatus`, { params });
  }
}
