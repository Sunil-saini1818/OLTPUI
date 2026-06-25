import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface CollegeId {
  collegeId: string; // e.g. "skit"
}

export interface BuiltUpAreaData {
  collegeBaId: string;
  instructionalArea: number;
  administrativeArea: number;
  amenitiesArea: number;
  circulationArea: number;
  collegeId: CollegeId; 
}

@Injectable({
  providedIn: 'root'
})
export class BuiltupareaService {

  constructor(private http: HttpClient) {}

getCollegeBuildAreaByCollegeId(collegeId: string): Observable<BuiltUpAreaData[]> {
  return this.http.get<BuiltUpAreaData[]>(`${baseUrl}/admin/collegeBuildArea/${collegeId}`);
}
// getCollegeBuildAreaByBaId(
//     collegeBaId: string
// ): Observable<BuiltUpAreaData> {

//   return this.http.get<BuiltUpAreaData>(
//     `${baseUrl}/admin/collegeBuildAreaByBaId/${collegeBaId}`
//   );
// }


}
