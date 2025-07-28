import { Injectable } from '@angular/core';
import { HostelMasterList } from '../models/hostel-master-list';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import baseUrl from './helper';
import { HostelCreateRequest } from '../models/hostel-create-request';
import { College } from '../models/college';
import { HostelFloorInfo } from '../models/hostel-floor-info';
import { HostelRoomRequest } from '../models/hostel-room-request';
import { HostelRoomInfo } from '../models/hostel-room-info';
import { HostelRoomType } from '../models/hostel-room-type';

@Injectable({
  providedIn: 'root'
})
export class HostelManagerService {

  constructor(private http: HttpClient) { }

  getAllHostels(): Observable<HostelMasterList[]> {
    return this.http.get<HostelMasterList[]>(`${baseUrl}/api/HostelManagerController/getHostelList`);
  }


  performNewHostel(request: HostelCreateRequest): Observable<string> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post<string>(`${baseUrl}/api/HostelManagerController/performNewHostel`, request, { responseType: 'text' as 'json' });
  }

  getCollegeList(): Observable<College[]> {
    return this.http.get<College[]>(`${baseUrl}/api/HostelManagerController/getClgNames`);
  }

  getHostelList(): Observable<HostelMasterList[]> {
    return this.http.get<HostelMasterList[]>(`${baseUrl}/api/HostelManagerController/getHostelList`);
  }

  createFloor(request: HostelFloorInfo): Observable<string> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post(
      `${baseUrl}/api/HostelManagerController/createFloor`,
      request,
      {
        headers: headers,
        responseType: 'text' as 'text' // ✅ precise type
      }
    );
  }



  getHostelByHostelId(id: string): Observable<HostelMasterList> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const params = new HttpParams().set('id', id);
    return this.http.get<HostelMasterList>(`${baseUrl}/api/room-request/getHostelByHostelId`, { headers, params });
  }

  getAllRoomRequests(status: string): Observable<HostelRoomRequest[]> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const params = new HttpParams().set('status', status);
    return this.http.get<HostelRoomRequest[]>(`${baseUrl}/api/HostelManagerController/showRequests`, { headers, params });
  }

  approveRoom(request: HostelRoomRequest, roomInfo: HostelRoomInfo): Observable<string> {
    // Build query parameters with all relevant fields
    let params = new HttpParams()
      .set('roomId', roomInfo.roomId)
      .set('floorId', roomInfo.floorId)
      .set('chair', roomInfo.chair.toString())
      .set('table', roomInfo.table.toString())
      .set('bed', roomInfo.bed.toString())
      .set('almirah', roomInfo.almirah.toString())
      .set('status', roomInfo.status)
      .set('hostelId', roomInfo.hostelId);

    // Include roomType if needed (e.g. roomType.roomTypeId)
    if (roomInfo.roomType?.roomTypeId) {
      params = params.set('roomType', roomInfo.roomType.roomTypeId);
    }

    return this.http.put<string>(`${baseUrl}/api/HostelManagerController/approveRoom`, request, { params });
  }


  getHostelRoomInfoByHostelIdAndRoomTypeAndStatus(
  selectedHostel: string,
  roomTypeId: string,
  status: string
): Observable<HostelRoomInfo[]> {
  const params = new HttpParams()
    .set('selectedHostel', selectedHostel)
    .set('roomTypeId', roomTypeId)
    .set('status', status);

  return this.http.get<HostelRoomInfo[]>(
    `${baseUrl}/api/HostelManagerController/getHostelRoomInfoByHostelIdAndRoomTypeAndStatus`,
    { params }
  );
}


  getRoomInfoByHostelId(hostelId: string): Observable<HostelRoomInfo[]> {
    return this.http.get<HostelRoomInfo[]>(`${baseUrl}/api/HostelManagerController/getHostelRoomInfoByHostelId`, {
      params: new HttpParams().set('hostelId', hostelId)
    });
  }


 findHostelRoomRequestByReqId(reqId: string): Observable<HostelRoomRequest> {
  const params = new HttpParams().set('reqId', reqId);
  return this.http.get<HostelRoomRequest>(
    `${baseUrl}/api/HostelManagerController/findHostelRoomRequestByReqId`,
    { params }
  );
}



  getHostelFloorInfo(): Observable<HostelFloorInfo[]> {
    return this.http.get<HostelFloorInfo[]>(`${baseUrl}/api/HostelManagerController/getHostelFloorInfo`);
  }

}
