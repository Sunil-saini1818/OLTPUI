import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';


export interface SurveyQuesdetail {
  surveyId: string;
  surveyName: string;
  // ... other fields as per backend response
}
@Injectable({
  providedIn: 'root'
})
export class LaunchService {
 
  constructor(private http: HttpClient) {}

  // Get survey questions by survey id
  // getSurveyQuestions(surveyId: string): Observable<SurveyQuesBank[]> {
  //   const params = new HttpParams().set('surveyid', surveyId);
  //   return this.http.get<SurveyQuesBank[]>(`${baseUrl}/api/survey/surveyList`, { params });
  // }

  // // Get all surveys list
  // getAvailableSurveys(): Observable<Survey[]> {
  //   return this.http.get<Survey[]>(`${baseUrl}/ems/surveys`);
  // }

  getSurveyList(): Observable<SurveyQuesdetail[]> {
    const url = `${baseUrl}/api/survey/surveyList`;
    return this.http.get<SurveyQuesdetail[]>(url);
  }
}
