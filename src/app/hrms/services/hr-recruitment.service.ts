import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HrRecruitmentService {

  private apiUrl = 'http://localhost:8090/hr/recruitment';

  constructor(private http: HttpClient) {}

  // Get new applications by college ID
  getNewApplications(collegeId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/applications`, { params: { collegeId } });
  }

  // Get applications filtered by type and vacancy ID
  getApplicationsByVacancy(type: string, vacancyId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/applications/byVacancy`, { params: { type, vacancyId } });
  }

  // Move application to next phase
  selectForNextPhase(applicationId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/applications/selectNextPhase`, null, { params: { applicationId } });
  }

  // Reject application with reason
  rejectApplication(applicationId: string, reason: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/applications/reject`, null, { params: { applicationId, reason } });
  }

  // View all vacancies for a college
  viewVacancies(clgId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/vacancies`, { params: { clgId } });
  }

  // Get department list for menu
  getDepartmentListForMenu(): Observable<any> {
    return this.http.get(`${this.apiUrl}/departments/menu`);
  }

  // Accept application by ID
  acceptApplication(applicationId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/applications/accept`, null, { params: { applicationId } });
  }

  // Get list of selected applicants by vacancy ID
  getSelectedApplicants(vacId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/applications/selected`, { params: { vacId } });
  }

  // Get all post types
  getPostList(): Observable<any> {
    return this.http.get(`${this.apiUrl}/posts`);
  }

  // Update selected employee information
  updateEmpSelected(employeeSelected: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/applications/selected`, employeeSelected);
  }

  // Get referral applicants list
  getReferralList(): Observable<any> {
    return this.http.get(`${this.apiUrl}/referrals`);
  }

  // Get basic application details by ID
  getApplicationBasic(ApplicationId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/applications/basic`, { params: { ApplicationId } });
  }

  // Get applicants by status and vacancy ID
  getApplicantsByStatusVacancy(Status: string, vacId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/applications/status`, { params: { Status, vacId } });
  }

  // Get vacancy details by vacancy ID
  getVacancyInfo(vacId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/vacancy/info`, { params: { vacId } });
  }

  // Get employee basic info by login ID
  getEmployeeBasic(LoginId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/employee/basic`, { params: { LoginId } });
  }

  // Get employee professional details by employee ID
  getEmployeeProfessional(empId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/employee/professional`, { params: { empId } });
  }

  // Add a new employee CV
  addEmployeeCv(employeeCv: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/employee/cv`, employeeCv);
  }

  // Get department details by department ID
  getDepartmentById(departmentId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/department`, { params: { departmentId } });
  }

  // Get post details by post ID
  getPostById(postid: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/post`, { params: { postid } });
  }
}
