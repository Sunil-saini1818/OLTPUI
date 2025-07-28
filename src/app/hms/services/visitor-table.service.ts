import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { HostelVisitorInfo } from '../models/hostel-visitor-info';
import { Visitor } from '../components/visitor-table/visitor-table.component';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class VisitorTableService {

  constructor(private http: HttpClient) { }

  submitVisitor(visitor: Visitor): Observable<string> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  const url = `${baseUrl}/api/VisitorTableController/submitVisitor`;
  console.log('Submitting to URL:', url);
  return this.http.post<string>(url, visitor, { headers ,  responseType: 'text' as 'json'});
}

  getVisitorTable(): Observable<HostelVisitorInfo[]> {
    console.log('Getting Visitors Info..........');
    return this.http.get<HostelVisitorInfo[]>(`${baseUrl}/api/VisitorTableController/visitorTable`);
  }

  exitVisitor(visitorId: string): Observable<string> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  const params = new HttpParams().set('visitor', visitorId);

  return this.http.post(
    `${baseUrl}/api/VisitorTableController/exitVisitor`,
    null,
    {
      headers,
      params,
      responseType: 'text'
    }
  );
}


}
