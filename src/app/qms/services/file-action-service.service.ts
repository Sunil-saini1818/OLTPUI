import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiConfig } from './helper';

@Injectable({
  providedIn: 'root'
})
export class FileActionService {
  private baseUrl = ApiConfig.BASE_URL;

  toApprover(record: any): Observable<string> {
    return this.http.put<string>(`${this.baseUrl}/toapprover`, record);
  }

  toAuthor(record: any): Observable<string> {
    return this.http.put<string>(`${this.baseUrl}/toauthor`, record);
  }

  postToReviewer(record: any): Observable<string> {
    return this.http.put<string>(`${this.baseUrl}/postToReviewer`, record);
  }

  constructor(private http: HttpClient) {}
}
