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

// Master Plan

getTotalArea(collegeBaId: string): Observable<number> {

  return this.http.get<number>(
    `${baseUrl}/admin/masterPlan/totalArea/${collegeBaId}`
  );
}

getAreaDetails(collegeBaId: string): Observable<AreaDetail[]> {

  return this.http.get<AreaDetail[]>(
    `${baseUrl}/admin/masterPlan/areaDetails/${collegeBaId}`
  );
}

getBlockDetails(collegeBaId: string): Observable<BlockDetail[]> {

  return this.http.get<BlockDetail[]>(
    `${baseUrl}/admin/masterPlan/blockDetails/${collegeBaId}`
  );
}

// Room Plan

getRoomPlan(collegeBaId: string): Observable<RoomPlan[]> {

  return this.http.get<RoomPlan[]>(
    `${baseUrl}/admin/masterPlan/roomPlan/${collegeBaId}`
  );
}

// Room Allocation Plan

getRoomAllocation(collegeBaId: string): Observable<RoomAllocation[]> {

  return this.http.get<RoomAllocation[]>(
    `${baseUrl}/admin/masterPlan/roomAllocation/${collegeBaId}`
  );
}

// Block List

getBlocks(collegeBaId: string): Observable<string[]> {

  return this.http.get<string[]>(
    `${baseUrl}/admin/masterPlan/blocks/${collegeBaId}`
  );
}

// Block Wise Room Plan

getBlockWiseRoomPlan(
  collegeBaId: string,
  blockName: string
): Observable<BlockWiseRoomPlan[]> {

  return this.http.get<BlockWiseRoomPlan[]>(
    `${baseUrl}/admin/masterPlan/blockWiseRoomPlan/${collegeBaId}/${blockName}`
  );
}
}
