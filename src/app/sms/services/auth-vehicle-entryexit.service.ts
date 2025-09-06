import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import smsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class AuthVehicleEntryService {
  private baseUrl = `${smsUrl}/sms/auth`; // Change to your base URL

  constructor(private http: HttpClient) {}
enterVehicle(no: string, category: string, id: string) {
  const params = new HttpParams()
    .set('no', no)
    .set('category', category)
    .set('id', id);
  return this.http.get(`${this.baseUrl}/enterVehicle`, { params, responseType: 'text' });
}

  

  exitVehicle(category: string, id: string, no: string) {
    const params = new HttpParams()
      .set('category', category)
      .set('id', id)
      .set('no', no);
    return this.http.get(`${this.baseUrl}/exitVehicle`, { params, responseType: 'text' });
  }
}
