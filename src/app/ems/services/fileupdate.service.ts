// import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import baseUrl from './helper';
// export interface Component {
//   componentId: String;
//   componentName: string;
// }
// export interface SurveyQuesdetail {
//   surveyId: string;
//   fileName: string;
//  dateOfCreation: Date;       // just the type here
//   // componentId: String | { componentId: String };
//   assignid: number;
//   surveyName: string;
//   // componentName:string;
//   component?: Component;  
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class FileupdateService {

//    constructor(private http: HttpClient) {}

//   getSurveys(): Observable<SurveyQuesdetail[]> {
//     return this.http.get<SurveyQuesdetail[]>(`${baseUrl}/api/survey/surveyList`); // Adjust endpoint
//   }

//   updateFile(survey: SurveyQuesdetail, file: File): Observable<any> {
//     const formData = new FormData();
//     formData.append('surveyQuesdetail', new Blob([JSON.stringify(survey)], { type: 'application/json' }));
//     formData.append('file', file);

//     return this.http.put(`${baseUrl}/api/survey/updateFilename`, formData);
//   }
// }


// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import baseUrl from './helper';

// export interface SurveyQuesdetail {
//   surveyId: string;
//   assignid: number;
//   conductorId: string;
//   dateOfCreation: Date;
//   componentId: {
//     componentId: string;
//   };
//   status: string;
//   comment: string;
//   fileName: string;
//   surveyName: string;
//   startDate: string;
//   endDate: string;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class FileupdateService {
//   constructor(private http: HttpClient) {}

//   getSurveys(): Observable<SurveyQuesdetail[]> {
//     return this.http.get<SurveyQuesdetail[]>(`${baseUrl}/api/survey/surveyList`);
//   }

//   updateFile(survey: SurveyQuesdetail, file: File): Observable<any> {
//     const formData = new FormData();
//     formData.append('surveyQuesdetail', new Blob([JSON.stringify(survey)], { type: 'application/json' }));
//     formData.append('file', file);

//     return this.http.put(`${baseUrl}/api/survey/updateFilename`, formData);
//   }
// }


import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const baseUrl = 'http://localhost:8090';  // Adjust your backend base URL

export interface ComponentId {
  componentId: string;
}

export interface SurveyQuesdetail {
  surveyId: string;
  assignid: number;
  conductorId?: string;
  dateOfCreation: Date;
  componentId: ComponentId;
  status?: string;
  comment?: string;
  fileName: string;
  surveyName: string;
  startDate?: string;
  endDate?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FileupdateService {
  constructor(private http: HttpClient) {}

  getSurveys(): Observable<SurveyQuesdetail[]> {
    return this.http.get<SurveyQuesdetail[]>(`${baseUrl}/api/survey/surveyList`);
  }

  updateFile(survey: SurveyQuesdetail, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('surveyQuesdetail', new Blob([JSON.stringify(survey)], { type: 'application/json' }));
    formData.append('file', file);
    return this.http.put(`${baseUrl}/api/survey/updateFilename`, formData);
  }
}
