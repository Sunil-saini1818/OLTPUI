import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CreateMarksListService {

  private baseUrl = 'http://localhost:8090/api/qms'; 

  constructor(private http: HttpClient) { }

 createMarksList(payload: {
  filename: string;
  ls: string[];
  university: any;
  college: any;
  result: any;
}): Observable<string> {
  return this.http.post(`${this.baseUrl}/createMarksList`, payload, { responseType: 'text' });
}
}
