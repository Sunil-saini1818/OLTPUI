import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

export interface VehicleDealer {
  dealerId: string;
  collegeId: string;
  dealerName: string;
  address: string;
  dealerContactNo: string;
}

@Injectable({
  providedIn: 'root',
})
export class DealerRegService {
  //private baseUrl = 'http://localhost:8090/Dealerr'; // Your backend URL

  constructor(private http: HttpClient) {}

  saveDealerInfo(dealer: VehicleDealer): Observable<string> {
    return this.http.post<string>(`${baseUrl}/Dealerr/Info`, dealer);
  }
}
