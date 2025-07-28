import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FacultyRequestBooks } from '../models/faculty-request-books';
import baseUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class FacultyRequestBooksService {
  constructor(private http: HttpClient) { }

  getRequest(req: number, cuid: string): Observable<FacultyRequestBooks> {
    const params = new HttpParams()
      .set('req', req.toString())
      .set('cuid', cuid);

    return this.http.get<FacultyRequestBooks>(`${baseUrl}/api/Request/getRequest`, { params });
  }
}
