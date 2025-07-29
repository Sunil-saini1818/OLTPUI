import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface BudgetReq {
  reqId: string;
  infrastructure: number;
  library: number;
  labEquip: number;
  labConsume: number;
  salary: number;
  maintenance: number;
  research: number;
  travel: number;
  misc: number;
  other: number;
  reason?: string; // Add this to support rejection reason
}

@Injectable({
  providedIn: 'root'
})
export class BudgetApproveService {

  constructor(private http: HttpClient) {}

  // Fetch budget requests for a department
  getBudgetRequests(deptId: string): Observable<BudgetReq[]> {
    const params = new HttpParams().set('dept', deptId);
    return this.http.get<BudgetReq[]>(`${baseUrl}/api/budget-requests/department`, { params });
  }

approveRequest(request: BudgetReq): Observable<any> {
  const body = {
    id: request.reqId
  };
  return this.http.post(`${baseUrl}/api/budget-requests/approve`, body);
}


// Reject a single request
rejectRequest(request: BudgetReq): Observable<any> {
  const body = {
    id: request.reqId,
    reason: request.reason || 'No reason provided'
  };
  return this.http.post(`${baseUrl}/api/budget-requests/reject`, body, {
    headers: { 'Content-Type': 'application/json' },
    responseType: 'json' // ensures Angular expects JSON
  });
}

  // Optional: fetch department list
  getDepartments(): Observable<string[]> {
    return this.http.get<string[]>(`${baseUrl}/api/budget-requests/departments`);
  }
}
