import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Observable } from 'rxjs';
import tmsUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class VehicleMaintainanceService {
 // private baseUrl = 'http://localhost:8090/Main/Maintenance';

  constructor(private http: HttpClient) {}

  getAllVehicles(): Observable<any[]> {
    return this.http.get<any[]>(`${tmsUrl}Main/Maintenance`).pipe(
      catchError((error: HttpErrorResponse) => {
        return throwError(() => error);
      })
    );
  }
}
