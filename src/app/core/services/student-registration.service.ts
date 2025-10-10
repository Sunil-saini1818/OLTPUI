// student-registration.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import baseUrl from './helper';
import { Batch, Enrollment, Student } from '../models/enrollment.model';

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


  submitUploadRegistration(bname: string, pid: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('bname', bname);
    formData.append('pid', pid);
    formData.append('file', file);
    return this.http.post(`${baseUrl}/StudentProvisionalRegistrationController/submitStudentRegistration`, formData,{withCredentials:true});
  }

  getAllBatches(): Observable<Batch[]> {
    return this.http.get<Batch[]>(`${baseUrl}/StudentProvisionalRegistrationController/allBatchList`,{withCredentials:true});
  }

  selectBatch(row: number): Observable<string> {
    // Assuming API modified to accept batchId; adjust if needed
    return this.http.get<string>(`${baseUrl}/StudentProvisionalRegistrationController/getBatchRowAction?row=${row}`, { responseType: 'text' as 'json',withCredentials:true });
  }

  // getBatchStudents(): Observable<Student[]> {
  //   return this.http.get<Enrollment[]>(`${baseUrl}/StudentProvisionalRegistrationController/getBatchStudentlist`,{ withCredentials: true }).pipe(
  //     map(list => list.map(item => ({
  //       studentId: item.stuRegId.regNo,
  //       firstName: item.stuRegId.firstName,
  //       lastName: item.stuRegId.lastName,
  //       email: item.stuRegId.email,
  //       phoneNo: item.stuRegId.mobileNoSelf,
  //       // college: item.stuRegId.batchId.collegeId ? item.stuRegId.batchId.collegeId.collegeId : 'Unknown',
  //       college: item.stuRegId.batchId.collegeId?.collegeId || 'Unknown',
  //       branch: item.stuRegId.batchId.branchId.branchName
  //     })))
  //   );
  // }

  getBatchStudents(): Observable<Student[]> {
  return this.http.get<Enrollment[]>(`${baseUrl}/StudentProvisionalRegistrationController/getBatchStudentlist`, { withCredentials: true }).pipe(
    map(list => list.map(item => ({
      studentId: item.stuRegId.regNo,
      firstName: item.stuRegId.firstName,
      lastName: item.stuRegId.lastName,
      email: item.stuRegId.email,
      phoneNo: item.stuRegId.mobileNoSelf,
      college: item.cfhId.batchId.collegeId?.collegeId || 'Unknown',
      branch: item.cfhId.batchId.branchId.branchName
    })))
  );
}

  sendStudents(): Observable<string> {
    return this.http.post<string>(`${baseUrl}/StudentProvisionalRegistrationController/sendRequestBatchStudent`, {}, { responseType: 'text' as 'json',withCredentials:true });
  }
}