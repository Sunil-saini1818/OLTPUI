import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdviserRegistration {
  emailId: string;
  password: string;
  gender: string;
  userName: string;
  contactNo: number;
  userType: string;
  suggestionregList: any[] | null;
}

@Injectable({
  providedIn: 'root'
})
export class ViewAdviseService {
  private apiUrl = 'http://localhost:8090/api/dino/getAdviserRegistration';

  constructor(private http: HttpClient) { }

  getAdviserRegistrations(): Observable<AdviserRegistration[]> {
    return this.http.get<AdviserRegistration[]>(this.apiUrl);
  }
}
