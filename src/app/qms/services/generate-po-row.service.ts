import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SarMatrixLabel {
  id: number;
  matrixId: number;
  labels: string;
  labelabb: string;
  template?: any;
}

@Injectable({
  providedIn: 'root'
})
export class GeneratePoRowService {
  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) {}

  saveSarMatrixLabels(labels: SarMatrixLabel[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/createSarMatrixLabel`, labels);
  }
}
