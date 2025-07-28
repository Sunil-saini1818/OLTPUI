import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SarService {
  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) {}

  createSar(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/createSar`, data);
  }
}
