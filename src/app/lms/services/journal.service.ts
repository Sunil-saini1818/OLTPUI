// services/journal-subscription.service.ts
import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { JournalSubscription } from '../models/journal-subscription';
import { Observable } from 'rxjs';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class JournalService {

  private apiUrl = 'http://localhost:8090/api/Subscribe/subscribe'; // backend API URL

  constructor(private http: HttpClient) { }

  subscribeJournal(journal: JournalSubscription): Observable<JournalSubscription> {
    return this.http.post<JournalSubscription>(this.apiUrl, journal);
  }
  getJournalList(collegeId: string): Observable<JournalSubscription[]> {
    const params = new HttpParams().set('collegeId', collegeId);
    return this.http.get<JournalSubscription[]>(`${baseUrl}/JournaList/getJournalList`, { params });
  }
}
