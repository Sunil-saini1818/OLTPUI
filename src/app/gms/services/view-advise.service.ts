import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import gmsUrl from './helper';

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

  constructor(private http: HttpClient) { }

  getAdviserRegistrations(): Observable<AdviserRegistration[]> {
    return this.http.get<AdviserRegistration[]>(`${gmsUrl}/api/dino/getAdviserRegistration`);

  }
}
