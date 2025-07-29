import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface PaymentMode {
  pmId: string;     // varchar(2) → string
  pnName: string;   // varchar(25) → string
}

@Injectable({
  providedIn: 'root'
})
export class PaymentModeService {

  constructor(private http: HttpClient) {}

  // POST a new payment mode
  addPaymentMode(paymentMode: PaymentMode): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${baseUrl}/api/payment-modes/addPaymentMode`, paymentMode, { headers, responseType: 'text' });
  }
}
