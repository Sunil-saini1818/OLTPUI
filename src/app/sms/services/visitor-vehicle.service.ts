import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class VisitorVehicleService {

  private baseUrl = `${smsUrl}/sms/visitor/enterVehicle`; // adjust if needed for proxy or localhost

  constructor(private http: HttpClient) {}

  submitVehicleEntry(data: any): Observable<any> {
    const params = new HttpParams()
      .set('type', data.vehicleType)
      .set('no', data.vehicleNo);

    // remove vehicleType and vehicleNo from the body before sending
    const visitorRecord = { ...data };
    delete visitorRecord.vehicleType;
    delete visitorRecord.vehicleNo;

    return this.http.post(this.baseUrl, visitorRecord, { params, responseType: 'text' });
  }
}
