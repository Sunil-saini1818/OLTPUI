import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { HostelStudentLeave } from '../models/hostel-student-leave';
import { HostelRoomShift } from '../models/hostel-room-shift';
import { HostelFloorInfo } from '../models/hostel-floor-info';


@Injectable({
  providedIn: 'root'
})
export class FacilityManagerService {

  constructor(private http: HttpClient) { }

  getHostelStudentLeaveByStatus(status: string = 'PENDING'): Observable<HostelStudentLeave[]> {
    const params = new HttpParams().set('status', status);
    // console.log(status);
    return this.http.get<HostelStudentLeave[]>(`${baseUrl}/api/FacilityManagerController/getHostelStudentLeaveByStatus`, { params });
  }

  approveStatus(leaves: HostelStudentLeave[]): Observable<void> {
    return this.http.put<void>(`${baseUrl}/api/FacilityManagerController/approveStatus`, leaves, { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) });
  }

  getHostelRoomShiftByStatus(status: string = 'PENDING'): Observable<HostelRoomShift[]> {
  const params = new HttpParams().set('string', status);  // Must match backend's @RequestParam String string
  return this.http.get<HostelRoomShift[]>(`${baseUrl}/api/FacilityManagerController/getHostelRoomShiftByStatus`, { params });
}


  approvedRoomShifts(roomShifts: HostelRoomShift[]): Observable<void> {
    const headers = new HttpHeaders({'Content-Type': 'application/json'});
    return this.http.put<void>(`${baseUrl}/api/FacilityManagerController/approvedStatus`, roomShifts, { headers });
  }

  createFloor(data: HostelFloorInfo): Observable<string> {
    const headers = new HttpHeaders({'Content-Type': 'application/json'});
    return this.http.post<string>(`${baseUrl}/api/FacilityManagerController/createFloor`, data, { headers });
  }

  // getTotalRooms()
}
