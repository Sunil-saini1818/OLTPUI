// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { ApiConfig } from './helper'; // adjust path as necessary

// @Injectable({
//   providedIn: 'root',
// })
// export class GraduateAttributesService {
//   private baseUrl = ApiConfig.BASE_URL;

//   constructor(private http: HttpClient) {}

//   createGraduateAttributes(data: any[]): Observable<any> {
//     return this.http.post(`${this.baseUrl}/createga`, data);
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiConfig } from './helper'; // adjust path as necessary

@Injectable({
  providedIn: 'root',
})
export class GraduateAttributesService {
  private baseUrl = ApiConfig.BASE_URL;

  constructor(private http: HttpClient) {}

  // Tell HttpClient to expect text response (not JSON)
  createGraduateAttributes(data: any[]): Observable<string> {
    return this.http.post(`${this.baseUrl}/createga`, data, { responseType: 'text' });
  }
}
