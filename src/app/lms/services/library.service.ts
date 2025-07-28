import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { LibraryDetails } from '../models/library-details';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {

  constructor(private http: HttpClient) { }

  getLibraryDetails(collegeId: string): Observable<LibraryDetails> {
    const params = new HttpParams().set('collegeId', collegeId);
    return this.http.get<LibraryDetails>(`${baseUrl}/getLibraryDetails`, { params });
  }

  createLibrary(libraryData: LibraryDetails): Observable<any> {
    return this.http.post(`${baseUrl}/createLibraryDetails`, libraryData);
  }

  updateLibrary(libraryData: LibraryDetails):Observable<any>{
    return this.http.put(`${baseUrl}/updateLibraryDetails`, libraryData);
  }
}
