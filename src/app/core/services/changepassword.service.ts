import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChangepasswordService {

  private apiUrl = 'http://localhost:8080/profile/changePassword'; // Backend endpoint

  constructor(private http: HttpClient) {}

  changePassword(data: ChangePasswordRequest): Observable<any> {
    const params = new HttpParams()
      .set('userName', data.oldPassword)       // Assuming oldPassword is actually the loginId/username
      .set('newPassword', data.newPassword);   // Only sending required params

    return this.http.put(this.apiUrl, null, {
      params,
      responseType: 'text'
    });
  }
}
