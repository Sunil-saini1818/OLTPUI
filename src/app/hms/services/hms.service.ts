import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import hmsUrl from './helper'; // Adjust path, e.g., const hmsUrl = 'http://localhost:8090';

@Injectable({
  providedIn: 'root'
})
export class HmsService {
  constructor(private http: HttpClient) {}

  getHostelRequests(): Observable<any[]> {
    return this.http.get<any[]>(`${hmsUrl}/viewHostelRequest`);
  }

  approveHostelRequest(request: any): Observable<string> {
    return this.http.post(`${hmsUrl}/approveHostelRequest`, request, { responseType: 'text' }).pipe(
      map(response => {
        console.log('Raw approve response:', response);
        try {
          // Attempt to parse as JSON in case it's an object
          const parsed = JSON.parse(response);
          return parsed.hostelId || response; // Use hostelId if JSON, else raw response
        } catch (e) {
          // If not JSON, return as string
          return response;
        }
      })
    );
  }

  rejectHostelRequest(request: any): Observable<string> {
    return this.http.post(`${hmsUrl}/rejectHostelRequest`, request, { responseType: 'text' });
  }
}