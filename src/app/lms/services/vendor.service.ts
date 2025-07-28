import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { College } from '../models/college';


export interface VendorDetails {
 vendorId: string;
  organization: string;
  authorisedPerson: string;
  email: string;
  adderess: string;
  contactNo: string;
  officeNo: string;
  tinNo: string;
  status: string;
  collegeId :College;
}

@Injectable({
  providedIn: 'root'
})
export class VendorService {

  constructor(private http: HttpClient) {}

  getVendorsList(collegeId: string): Observable<VendorDetails[]> {
    const params = new HttpParams().set('collegeId', collegeId);
    return this.http.get<VendorDetails[]>(`${baseUrl}/getVendorsList`, { params });
  }
addNewVendor(ven: VendorDetails): Observable<string> {
  return this.http.post<string>(
    `${baseUrl}/addNewVendor`,
    ven,
    { responseType: 'text' as 'json' }
  );
}

getVendor(vendorId:string,collegeId: string):Observable<VendorDetails>{
  const params = new HttpParams().set('collegeId', collegeId).set('vid',vendorId);
  return this.http.get<VendorDetails>(`${baseUrl}/getVendor`, { params });
}
 deleteVendor(VendorData:VendorDetails):Observable<any>{
   return this.http.put<VendorDetails>(`${baseUrl}/deleteVendor`,VendorData,);
 }  
}
