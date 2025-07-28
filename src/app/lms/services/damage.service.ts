import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DamageBook {
  accessionNo: string;
  issuable: number; // Use 'boolean' if you convert it in the backend
}

export interface DamageItem {
  itomno: number;
  accessionno: string;
  issuable: number; 
}

@Injectable({
  providedIn: 'root'
})
export class DamageService {
  private baseUrl = 'http://localhost:8090/AddDamage';

  constructor(private http: HttpClient) {}

  addDamageBook(book: DamageBook): Observable<string> {
    return this.http.post(`${this.baseUrl}/addDamageBook`, book, { responseType: 'text' });
  }

  addDamageItem(item: DamageItem): Observable<string> {
    return this.http.post(`${this.baseUrl}/addDamageItem`, item, { responseType: 'text' });
  }
}
