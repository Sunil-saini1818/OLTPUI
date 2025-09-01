import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // Added 'of' import
import { map } from 'rxjs/operators';
import hmsUrl from '../hms/services/helper';
import { StudentData } from '../homeInterfaces/StudentData';

export interface Hostel {
  hostelId: string;
  name: string;
  address: string;
  floors: number;
  hostelType: string;
  totalRooms: number;
  rId: string;
  roomTypes: number;
  collegeId: { collegeId: string };
}

export interface RoomType {
  roomTypeId: string;
  roomTypeName: string;
}
@Injectable({
  providedIn: 'root'
})
export class RoomRequestService {// Backend URL

  constructor(private http: HttpClient) {}

  fetchHostels(gender: string | undefined): Observable<Hostel[]> {
    if (!gender) {
      console.warn('Gender is undefined, returning empty hostel list');
      return of([]); // Return empty list if gender is undefined
    }
    const params = new HttpParams().set('gender', gender);
    return this.http.get<Hostel[]>(`${hmsUrl}/api/room-request/gethostel`, { params }).pipe(
      map((response: Hostel[]) => {
        console.log('Hostel response:', response); // Debug log
        return response;
      })
    );
  }

  fetchRoomTypes(hostelId: string): Observable<RoomType[]> {
    if (!hostelId) {
      console.warn('Hostel ID is undefined, returning empty room type list');
      return of([]);
    }
    const params = new HttpParams().set('hostel', hostelId);
    return this.http.get<RoomType[]>(`${hmsUrl}/api/HostelManagerController/getroomType`, { params }).pipe(
      map((response: RoomType[]) => {
        console.log('Room type response:', response); // Debug log
        return response;
      })
    );
  }

  getStudentData(regNo: string, dob: string): Observable<StudentData> {
    const params = new HttpParams()
      .set('registrationNumber', regNo)
      .set('dateOfBirth', dob);
    return this.http.get<StudentData[]>(`${hmsUrl}/api/room-request/checkStudent`, { params }).pipe(
      map((response: StudentData[]) => {
        console.log('Backend response:', response); // Debug log
        if (response && response.length > 0) {
          return {
            ...response[0],
            regNo: String(response[0].regNo), // Ensure regNo is a string
            batchId: {
              ...response[0].batchId,
              uId: { uId: response[0].batchId.uId.uId },
              collegeId: { collegeId: response[0].batchId.collegeId.collegeId }
            }
          };
        }
        throw new Error('No student data found');
      })
    );
  }

  submitRoomRequest(hostelName: string, roomType: string, regNo: string): Observable<any> {
  // Use query parameters to send data
  const params = new HttpParams()
    .set('hostelName', hostelName)
    .set('roomType', roomType)
    .set('regNo', regNo);

  return this.http.post(`${hmsUrl}/api/room-request/hosteladdRequest`, null, { params ,responseType: 'text'});
}

}