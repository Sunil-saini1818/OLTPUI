import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface TakeSurvey {
  surveypaperId: number;
  surveyId: string;
  startdate?: string;
  enddate?: string;
  status: string;
  surveyName: string;
  maxtime?: number;
  componentName?: string;
  maxQues?: number;
  questionfilename?: string;
  questionPaper?: any;
}

export interface SurveyQuesBank {
  qid: number;
  question: string;
  // add other fields
}

export interface SurveyResult {
  resultid: number;
  loginid: string;
  paperid: number;
  answer_sheet_set:string;
  // add other fields
}
@Injectable({
  providedIn: 'root'
})
export class AcceptService {

  constructor(private http: HttpClient) { }

  getSurveyPaper(paperid: number): Observable<SurveyQuesBank[]> {
    const params = new HttpParams().set('surveypaperId', paperid.toString());
    return this.http.get<SurveyQuesBank[]>(`${baseUrl}/ems/takeSurvey/getSurveyPaper`, { params });
  }

  getSurveyFormBySurveyId(surveyid: string): Observable<SurveyQuesBank[]> {
    const params = new HttpParams().set('surveyid', surveyid);
    return this.http.get<SurveyQuesBank[]>(`${baseUrl}/ems/takeSurvey/getSurveyFormBySurveyId`, { params });
  }

  getResultByLoginAndPaper(loginid: string, pid: number): Observable<SurveyResult[]> {
    const params = new HttpParams()
      .set('loginid', loginid)
      .set('pid', pid.toString());
    return this.http.get<SurveyResult[]>(`${baseUrl}/ems/takeSurvey/getResultObjByloginIdPaperId`, { params });
  }

  createResult(result: SurveyResult): Observable<string> {
    return this.http.post<string>(`${baseUrl}/ems/takeSurvey/createResultSet`, result,{ responseType: 'text' as 'json' });
  }

  updateResult(result: SurveyResult): Observable<string> {
    return this.http.put<string>(`${baseUrl}/ems/takeSurvey/updateResultObj`, result);
  }

  // Add this in AcceptService:
getTakeSurveys(): Observable<TakeSurvey[]> {
  return this.http.get<TakeSurvey[]>(`${baseUrl}/ems/takeSurvey/getTakeSurvey`);
}

}
