import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import gmsUrl from './helper';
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
    return this.http.get<any>(`${gmsUrl}/api/dino/tofindTableIdMaxkeyByTableName?s=${name}`);
  }

  // ✏️ PUT to update maxPrimaryKey
  updateTableIdMaxkey(data: any): Observable<string> {
    return this.http.put(`${gmsUrl}/api/dino/doUpdateTableIdMaxkey`, data, {
      responseType: 'text'
    });
  }
  

}

