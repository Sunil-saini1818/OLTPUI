import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface BudgetReq {
  id: number;
  department: string;
  status: string;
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

  [key: string]: number | string; // ✅ Add this line
}


@Injectable({
  providedIn: 'root'
})
export class BudgetService {


  constructor(private http: HttpClient) {}

 getBudgetRequestsByDepartment(dept: string): Observable<BudgetReq[]> {
  const params = { dept }; // ✅ correct key
  return this.http.get<BudgetReq[]>(`${baseUrl}/api/department`, { params });
}

}


