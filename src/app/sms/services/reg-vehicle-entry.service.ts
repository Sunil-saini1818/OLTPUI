import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from './helper';

export interface RegVehicleResponse {
  status: string;   // e.g. "success", "failure", "exit not done", "wrong no"
  message?: string; // optional message from backend
}

@Injectable({
  providedIn: 'root'
})
export class RegVehicleEntry {

  private baseUrl = `${smsUrl}/sms/regvehicle`;

  constructor(private http: HttpClient) {}
registerVehicle(vehicleNo: string): Observable<string> {
  const params = new HttpParams().set('no', vehicleNo);
  return this.http.post<string>(`${this.baseUrl}/enterRegVehicle11`, null, { params, responseType: 'text' as 'json' });
}

}
