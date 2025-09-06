import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class VisitorVehicleExitService {
  private baseUrl = `${smsUrl}/sms/visitor/exitVehicle`;

  constructor(private http: HttpClient) {}

  submitVehicleExit(visitorId: string, vehicleNo: string): Observable<any> {
    const params = new HttpParams()
      .set('id', visitorId)
      .set('no', vehicleNo);

    // No body needed, backend only uses query params
    return this.http.post(this.baseUrl, null, { params, responseType: 'text' });
  }
}
