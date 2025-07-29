import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class RouteDetailService {
 // private baseUrl = 'http://localhost:8090/Route/Detail';

  constructor(private http: HttpClient) {}

  getRouteDetails(routeId: string): Observable<any> {
    const params = new HttpParams().set('routeId', routeId);
    return this.http.get(`${baseUrl}/Route/Detail`, { params });
      }
  }