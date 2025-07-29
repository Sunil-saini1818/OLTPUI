import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class ComplaintactionService {
 //private baseUrl = 'http://localhost:8080/api/dino';

  constructor(private http: HttpClient) {}

  getComplaintActionsByCid(cid: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getListOfComplaintActionbycid/${cid}`);
  }
}

