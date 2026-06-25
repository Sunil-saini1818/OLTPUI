import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface Area {
  instructionalArea: number;
  administrativeArea: number;
  amenitiesArea: number;
  circulationArea: number;
}
@Injectable({
  providedIn: 'root'
})
export class AreaService {


  constructor(private http: HttpClient) {}

  createArea(area: Area): Observable<string[]> {
  return this.http.post<string[]>(`${baseUrl}/admin/collegeBuildArea`, area, {
    responseType: 'text' as 'json'  // Force text parsing
  });
}
  getCollegeBuildAreaByBaId(collegeBaId: string): Observable<any> {
  return this.http.get<any>(
    `${baseUrl}/admin/collegeBuildAreaByBaId/${collegeBaId}`
  );
}



}
