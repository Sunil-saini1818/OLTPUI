import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface SurveyQuesBank {
  qid: number;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  option5: string;
 
}

@Injectable({
  providedIn: 'root'
})
export class SurveyService {

  constructor(private http: HttpClient) {}

  getQuestions(): Observable<SurveyQuesBank[]> {
    return this.http.get<SurveyQuesBank[]>(`${baseUrl}/api/survey/quesList`);
  }
}

