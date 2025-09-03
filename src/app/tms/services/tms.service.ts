import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import tmsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class TmsService { // API endpoint

  constructor(private http: HttpClient) {}

  getTmsDetails(): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/tms-details`);
  }
  getVehicleList(): Observable<any[]> {
    return this.http.get<any[]>(`${tmsUrl}/vehicle-list`);
  }
  getRouteList(): Observable<string[]> {
    return this.http.get<string[]>(`${tmsUrl}/route-list`);
  }

  getRouteDetails(routeId: string,collegeid: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/route-details?routeId=${routeId}&collegeid=${collegeid}`);
  }
  getBusMemberOnStops(routeId: string, collegeId: string, stop: string | null): Observable<any> {
    const url = stop
      ? `${tmsUrl}/bus-member-on-stops?routeId=${routeId}&collegeid=${collegeId}&stop=${stop}`
      : `${tmsUrl}/bus-member-on-stops?routeId=${routeId}&collegeid=${collegeId}`;
    return this.http.get<any>(url);
  }
}
