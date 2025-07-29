/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class SuggestionUserService {
  //private baseUrl = 'http://localhost:8090';

  constructor(private http: HttpClient) {}

  getSuggestionsByDept(dept: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getGrievanceRegbyCompAgainstDept?department=${dept}`);
  }

  getSuggestionsByStatusAndDept(dept: string, status: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getGrievanceRegBystatusandDep?department=${dept}&s=${status}`);
  }

  getDescriptionsBySuggestionId(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getSuggestionDescriptionBySId?did=${id}`);
  }

  updateReminder(suggestionId: string, newReminder: number): Observable<string> {
    return this.http.put(`${baseUrl}/api/dino/updatereminderSuggestionRegByid?id=${suggestionId}`, newReminder, { responseType: 'text' });
  }
}
*/
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class SuggestionUserService {
  constructor(private http: HttpClient) {}

  getSuggestionsByDept(dept: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getGrievanceRegbyCompAgainstDept?department=${dept}`);
  }

  getSuggestionsByStatusAndDept(dept: string, status: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getGrievanceRegBystatusandDep?department=${dept}&s=${status}`);
  }

  getDescriptionsBySuggestionId(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getSuggestionDescriptionBySId?did=${id}`);
  }

  updateReminder(suggestionId: string, newReminder: number): Observable<string> {
    return this.http.put(`${baseUrl}/api/dino/updatereminderSuggestionRegByid?id=${suggestionId}`, newReminder, {
      responseType: 'text'
    });
  }
}
