// student-registration.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

interface Branch {
  name: string;
  id: string;
}

interface Program {
  name: string;
  id: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentRegistrationService {


  constructor(private http: HttpClient) { }

  getBranches(): Observable<Branch[]> {
    return this.http.get<Branch[]>(`${baseUrl}/StudentProvisionalRegistrationController/getBranches`,{withCredentials:true});
  }

  getPrograms(branchId: string): Observable<Program[]> {
    return this.http.get<Program[]>(`${baseUrl}/StudentProvisionalRegistrationController/getPrograms?branchId=${branchId}`,{withCredentials:true});
  }

  submitRegistration(formData: any): Observable<{ message: string, regno: string }> {
    return this.http.post<{ message: string, regno: string }>(`${baseUrl}/StudentProvisionalRegistrationController/submit`, formData,{withCredentials:true});
  }
  getSession(ProgramId: string): Observable<Program[]> {
    return this.http.get<Program[]>(`${baseUrl}/StudentProvisionalRegistrationController/getSession?ProgramId=${ProgramId}`,{withCredentials:true});
  }
}