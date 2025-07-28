import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ViewDamageService {
  private baseUrl = 'http://localhost:8090/api/Damage';  // Change to your backend URL

  constructor(private http: HttpClient) {}

  getBookDamage(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getBookDamage`);
  }

  getItemDamage(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getItemDamage`);
  }
}
