import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class TableIdService {


  constructor(private http: HttpClient) {}

 /* getAllTableKeys(): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/tofindTableIdMaxkeyByTableName?s=BATCH`);
  }
   */
  // 🔍 GET by user input
  getTableIdMaxkeyByName(name: string): Observable<any> {
    return this.http.get<any>(`${baseUrl}/api/dino/tofindTableIdMaxkeyByTableName?s=${name}`);
  }

  // ✏️ PUT to update maxPrimaryKey
  updateTableIdMaxkey(data: any): Observable<string> {
    return this.http.put(`${baseUrl}/api/dino/doUpdateTableIdMaxkey`, data, {
      responseType: 'text'
    });
  }
  

}

