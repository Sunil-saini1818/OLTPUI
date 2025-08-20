import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface AreaDetail {
  name: string;
  valueSqM: number;
}

export interface BlockDetail {
  blockName: string;
  location: string;
  carpetArea: number;
}

export interface RoomPlan {
  areaType: string;
  roomType: string;
  carpetArea: number;
}

export interface RoomAllocation {
  roomNo: string;
  roomType: string;
  branchName: string;
  blockName: string;
}

export interface BlockWiseRoomPlan {
  areaType: string;
  totalAvailable: number;
  noOfAvailableRooms: number;
}
@Injectable({
  providedIn: 'root'
})
export class RoomMasterPlanServiceService {


  constructor(private http: HttpClient) {}

  getTotalArea(): Observable<number> {
    return this.http.get<number>(`${baseUrl}/totalArea`);
  }

  getAreaDetails(): Observable<AreaDetail[]> {
    return this.http.get<AreaDetail[]>(`${baseUrl}/areaDetails`);
  }

  getBlockDetails(): Observable<BlockDetail[]> {
    return this.http.get<BlockDetail[]>(`${baseUrl}/blockDetails`);
  }

  getRoomPlan(): Observable<RoomPlan[]> {
    return this.http.get<RoomPlan[]>(`${baseUrl}/roomPlan`);
  }

  getRoomAllocation(): Observable<RoomAllocation[]> {
    return this.http.get<RoomAllocation[]>(`${baseUrl}/roomAllocation`);
  }

  getBlocks(): Observable<string[]> {
    return this.http.get<string[]>(`${baseUrl}/blocks`);
  }

  getBlockWiseRoomPlan(blockName: string): Observable<BlockWiseRoomPlan[]> {
    return this.http.get<BlockWiseRoomPlan[]>(`${baseUrl}/blockWiseRoomPlan/${blockName}`);
  }
}
