import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SarMatrix {
  id: number;
  lebal: string; 
}

export interface SarProgramOutcome {
  PNo: string;
  value: string;
  selected?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AssignPoService {
  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) {}

  getSarMatrixList(): Observable<SarMatrix[]> {
   
    return this.http.get<SarMatrix[]>(`${this.baseUrl}/sarMatrixList`);
  }

  getProgramOutcomes(): Observable<SarProgramOutcome[]> {
    return this.http.get<SarProgramOutcome[]>(`${this.baseUrl}/programOutcomes`);
  }

  assignPO(selectedPOs: SarProgramOutcome[]): Observable<any> {
    // POST selected POs to backend
    return this.http.post(`${this.baseUrl}/assignPO`, selectedPOs);
  }

  createCustomPO(customValue: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/createCustomPo`, { value: customValue });
  }

  finishAssign(): Observable<any> {
    return this.http.post(`${this.baseUrl}/finishAssign`, {});
  }
}
