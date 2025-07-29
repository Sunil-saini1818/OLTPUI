import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

interface VehicleDealer {
  dealerId: string;
  dealerName: string;
  address: string;
  dealerContactNo: string;
  collegeId: string;
}

@Injectable({
  providedIn: 'root'
})
export class GetdealersService {
 // private apiUrl = 'http://localhost:8090/dealer/getdealers'; // your backend endpoint

  constructor(private http: HttpClient) {}

  getDealers(collegeId: string): Observable<VehicleDealer[]> {
    // Pass collegeId as a query parameter
    return this.http.get<VehicleDealer[]>(`${baseUrl}/dealer/getdealers?collegeid=${collegeId}`);
  }
}
