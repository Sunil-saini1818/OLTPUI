import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';

export interface SecurityReport {
  reportId: string;
  reportType: string;
  reportData?: string;
  date: string;

  staffReportId?: { employeeId: string } | null;
  visitorReportId?: { visitorId: string } | null;
  regVehicleReportId?: { vehicleId: string } | null;
  staffVehicleReportId?: { vehicleId: string } | null;
  visitorVehicleReportId?: { vehicleId: string } | null;
  studentReportId?: { studentId: string } | null;

  adminResponse?: string;
  authType?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EditReportService {
  private apiUrl = `${BASE_URL}/report/editReport`;

  constructor(private http: HttpClient) {}

  updateReport(report: SecurityReport): Observable<string> {
    return this.http.put(this.apiUrl, report, { responseType: 'text' });
  }
}
