import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface RoomTypePayload {
  areaType: string;
  roomType: string;
}
@Injectable({
  providedIn: 'root'
})
export class RoomtypeService {

  constructor(private http: HttpClient) {}

  createRoomType(data: RoomTypePayload): Observable<any> {
    return this.http.post(`${baseUrl}/room-types`, data);
  }
}
