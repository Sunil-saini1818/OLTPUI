import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import baseUrl from './helper';
import { Observable } from 'rxjs';
import gmsUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class CheckSuggestionService {
   constructor(private http: HttpClient) {}

  getSuggestionBySid(sid: string): Observable<any> {
    return this.http.get(`${gmsUrl}/api/dino/getSuggestionregbySid/` + sid);
  }
}