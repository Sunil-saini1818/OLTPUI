import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class MaintainanceDisplayService {
  // private baseUrl = 'http://localhost:8090/Main/Vehicle'; // 

  constructor(private http: HttpClient) {}

  getVehicleDetails(data: any) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post(`${baseUrl}/Main/Vehicle`, data, {
      headers: headers,
      responseType: 'text' // ✅ If backend returns plain text JSON (string)
    });
  }
}
