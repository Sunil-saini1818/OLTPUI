import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface Block {
  blockName: number;
  blockLocation: string;
  carpetArea: number;
  noOfFloor: number;
  roomsPerFloor: number;
  blockId:number;
  collegeId:string;
}
@Injectable({
  providedIn: 'root'
})
export class CreateblockService {

  constructor(private http: HttpClient) {}

  createBlock(block: Block): Observable<string> {
    return this.http.post<string>(`${baseUrl}/admin/collegeBlock`, block);
  }
getBlockByCollegeId(collegeId: string): Observable<Block> {
  return this.http.get<Block>(`${baseUrl}/admin/collegeBlock`, {
    params: { collegeId }
  });
}
}
