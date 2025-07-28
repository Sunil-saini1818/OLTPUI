import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';


export interface SurveyComponent {
  componentId: string;
  componentName: string;
  numberOfSurvey:  Number;
}

@Injectable({
  providedIn: 'root'
})
export class AddSurveyComponentService {
//  private baseUrl = 'http://localhost:8080/addComponent';

  constructor(private http: HttpClient) { }

  addComponent(component: SurveyComponent): Observable<string> {
    // return this.http.post<string>(this.baseUrl, component);
     return this.http.post<string>(`${baseUrl}/api/survey/addComponent`, component,   
      { responseType: 'text' as 'json' } );
  }
}
