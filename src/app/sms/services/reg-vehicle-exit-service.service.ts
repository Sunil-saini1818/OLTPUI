import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class RegVehicleExitService {
  private baseUrl = `${smsUrl}/sms/regvehicle`;

  constructor(private http: HttpClient) {}

  exitVehicle(vehicleNo: string): Observable<string> {
  const params = new HttpParams().set('no', vehicleNo);
  return this.http.post<string>(
    `${this.baseUrl}/exitRegVehicle11`,  // <-- updated URL
    null,
    { params, responseType: 'text' as 'json' }
  );
}
}
