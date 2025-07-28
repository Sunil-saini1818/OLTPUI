import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface VehicleEntryResponse {
  // Define response properties if you know them, e.g.:
  status: string;
  message?: string;
  // Add more fields as per your backend response
}

@Injectable({
  providedIn: 'root'
})
export class VehicleEntryService {

  private baseUrl = 'http://localhost:8090/sms/regvehicle';

  constructor(private http: HttpClient) {}

  registerVehicle(vehicleNo: string): Observable<VehicleEntryResponse> {
    const params = new HttpParams().set('no', vehicleNo);
    // POST with empty body and query param
    return this.http.post<VehicleEntryResponse>(`${this.baseUrl}/enterRegVehicle11`, null, { params });
  }
}
