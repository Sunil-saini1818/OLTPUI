// suggestion.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
@Injectable({
  providedIn: 'root'
})

export class SuggestionService {
    private baseUrl = 'http://localhost:8090';

  constructor(private http: HttpClient) {}

  getAllSuggestionsByDept(dept: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getListOfSuggestionsByDept?department=${dept}`);
  }

  getSuggestionsByStatusAndDept(dept: string, status: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getSuggestionRegBystatusandDep?department=${dept}&s=${status}`);
  }
}