import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MarksInfoDTO {
  recordId: number;
  marksAwarded: number;
  marksQuoted: number;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class StatusSarService {
  private baseUrl = 'http://localhost:8090/api/qms/marks';  // backend endpoint prefix

  constructor(private http: HttpClient) { }

  getMarksInfoByTemplateId(templateId: number): Observable<MarksInfoDTO[]> {
    return this.http.get<MarksInfoDTO[]>(`${this.baseUrl}/${templateId}`);
  }
}

