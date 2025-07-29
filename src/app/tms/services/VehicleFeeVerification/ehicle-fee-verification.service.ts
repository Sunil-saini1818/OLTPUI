import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class VehicleFeeVerificationService {
//  private baseUrl = 'http://localhost:8090/feeReg/getvehiclefee';

  constructor(private http: HttpClient) {}

  getVehicleFee(regNo: string, collegeId: string, session: string, stopCode: string): Observable<any> {
    const url = `${baseUrl}/feeReg/getvehiclefee?regno=${regNo}&collegeid=${collegeId}&session=${session}&stopcode=${stopCode}`;
    return this.http.get<any>(url);
  }
}

