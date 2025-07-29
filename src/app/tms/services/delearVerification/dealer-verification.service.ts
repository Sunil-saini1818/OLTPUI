import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

export interface VehicleDealer {
  // define fields as per your backend's VehicleDealer model
  dealerId: string;
  dealerName?: string;
  address?: string;
  dealerContactNo?: string;
  // add other fields as needed
}

@Injectable({
  providedIn: 'root',
})
export class DealerVerificationService {
 // private baseUrl = 'http://localhost:8090/dealer'; // replace with your backend base URL

  constructor(private http: HttpClient) {}

  getDealers(collegeid: string): Observable<VehicleDealer[]> {
    const params = new HttpParams().set('collegeid', collegeid);
    return this.http.get<VehicleDealer[]>(`${baseUrl}/dealer/getdealers`, { params });
  }

  verifyDealer(delId: string): Observable<VehicleDealer> {
    const params = new HttpParams().set('delId', delId);
    return this.http.get<VehicleDealer>(`${baseUrl}/dealer/Verify`, { params });
  }
}
