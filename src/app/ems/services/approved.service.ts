// survey.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface RoleAssignmentDTO {
  assignId: number;
  status: string;
}

export interface SurveyComponentDTO {
  componentId: string;
  componentName: string;
}
export interface SurveyQuesdetail {
  surveyId: string;
  conductorId: string;
  dateOfCreation: string | Date;
  dateOfApproval: string | Date;
  fileName: string;
  surveyName: string;
  status: string;
  componentId: SurveyComponentDTO;
  assignid: RoleAssignmentDTO;
}


@Injectable({
  providedIn: 'root'
})
export class ApprovedService {


  constructor(private http: HttpClient) { }

  getSurveyList(): Observable<SurveyQuesdetail[]> {
    return this.http.get<SurveyQuesdetail[]>(`${baseUrl}/api/survey/surveyList`);
  }
}

