import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Vacancy } from '../homeInterfaces/Vacancy';
import hrmsUrl from '../hrms/services/helper';
import { ApplicantBasic } from '../homeInterfaces/ApplicantBasic';


interface Applicant {
  applicationId: string;
  applicantId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  salutation: string;
  dateOfBirth: string;
  emailId: string;
  phoneNo: number;
  tenthMarks: number;
  tenthMaxMarks: number;
  twelthMarks: number;
  twelthMaxMarks: number;
  highestQualification: string;
  descriptionHq: string;
  university: string;
  yearOfPassingHq: number;
  percentageHq: number;
  status: string;
  typeApplicaition: string;
  monthsContract: number;
  typecategory: string;
  totalPhases: number;
  presentPhase: number;
  phaseName: string | null;
  reasonRejection: string | null;
  boardOfTenth: string;
  boardOfTwelth: string;
  boardOfGraduation: string;
  boardOfPg: string | null;
  boardOfDiploma: string | null;
  diplomaMarks: number;
  diplomaMaxMarks: number;
  yearOfPassing10: number;
  yearOfPassing12: number;
  yearOfPassingGraduation: number;
  yearOfPassingPg: number;
  yearOfPassingDiploma: number;
  grauaduationMarks: number;
  grauaduationMaxMarks: number;
  pgMarks: number;
  pgMaxMarks: number;
  experience: string | null;
  document: string | null;
  r1name: string;
  r1mail: string;
  r1contact: number;
  r2name: string;
  r2mail: string;
  r2contact: number;
  r3name: string;
  r3mail: string;
  r3contact: number;
  vacancyId: {
    vacancyId: string;
    post: { postName: string };
    departmentId: { deptName: string };
    finalSalary: number;
    lastDate: string;
  };
}


export interface EmployeeDetails {
  employeeId: string;
  reason: string;
  relation: string;
  applicantId: string;
}
@Injectable({
  providedIn: 'root'
})
export class VacancyService {

  constructor(private http: HttpClient) {}

  getVacancies(): Observable<Vacancy[]> {
    return this.http.get<Vacancy[]>(`${hrmsUrl}/organization/vacancies/latest?status=Open`).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed to fetch vacancies'));
      })
    );
  }
   applyForVacancy(application: ApplicantBasic): Observable<string> {
    return this.http.post<string>(`${hrmsUrl}/organization/vacancy/apply`, application).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed to submit application'));
      })
    );
  }

  submitReferences(formData: FormData): Observable<any> {
    return this.http.post(`${hrmsUrl}/organization/multipart/form-data`, formData);
  }
  getApplicantById(applicantId: string): Observable<Applicant> {
    return this.http
      .get<{ status: string; message: string; data: Applicant }>(`${hrmsUrl}/organization/find/applicant?applicantId=${applicantId}`)
      .pipe(
        map((response) => {
          if (response.data.status !== 'Accepted') {
            throw new Error('This page is only for accepted applicants.');
          }
          return response.data;
        }),
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while fetching applicant details.';
          if (error.status === 404) {
            errorMessage = 'Applicant not found. Please check the Applicant ID.';
          } else if (error.message) {
            errorMessage = error.message;
          }
          return throwError(() => new Error(errorMessage));
        })
      );
  }

  submitEmployeeDetails(details: EmployeeDetails): Observable<any> {
    return this.http.post(`${hrmsUrl}/organization/applicant/compassionate/add`, details);
  }
}
