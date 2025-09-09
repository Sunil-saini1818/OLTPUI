import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import hmsUrl from './helper'; // Adjust path, e.g., const hmsUrl = 'http://localhost:8090';

export interface Hostel {
  hostelId: string;
  name: string;
  address: string;
  floors: number;
  hostelType: string;
  totalRooms: number;
  rId: string;
  roomTypes: number;
  collegeId: { collegeId: string };
}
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

  getHostels(): Observable<Hostel[]> {
    return this.http.get<Hostel[]>(`${hmsUrl}/api/HostelManagerController/getHostelList`);
  }
  getHostelById(id: string): Observable<Hostel> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const params = new HttpParams().set('id', id);
    return this.http.get<Hostel>(`${hmsUrl}/api/room-request/getHostelByHostelId`, { headers, params });
  }
}