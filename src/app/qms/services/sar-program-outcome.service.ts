import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SarProgramOutcome {
  id?: number;
  pNo: string;
  value: string;
  template?: number;
}

@Injectable({
  providedIn: 'root'
})
export class SarProgramOutcomeService {
  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) {}

  // createSarProgramOutcome(poList: SarProgramOutcome[]): Observable<any> {
  //   return this.http.post(`${this.baseUrl}/createSarProgramOutcome`, poList);
  // }

  createSarProgramOutcome(poList: SarProgramOutcome[]): Observable<any> {
  return this.http.post(`${this.baseUrl}/createSarProgramOutcome`, poList, { responseType: 'text' });
}

}

