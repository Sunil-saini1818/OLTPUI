import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class AuthVehicleRegService {

  private baseUrl = `${smsUrl}/sms/vehicle/registerVehicle`;

  constructor(private http: HttpClient) {}

  registerVehicle(
    id: string,
    category: string,
    vehicleNo: string,
    regNo: string
  ): Observable<string> {
    const params = new HttpParams()
      .set('id', id)
      .set('category', category)
      .set('no', vehicleNo)
      .set('regNo', regNo);

    return this.http.post(this.baseUrl, null, {
      params,
      responseType: 'text' // expect a plain string response
    });
  }
}
