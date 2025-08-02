import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserSession } from 'src/app/homeInterfaces/userSession';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSessionSubject = new BehaviorSubject<UserSession | null>(null);
  userSession$ = this.userSessionSubject.asObservable();

  setUserSession(session: UserSession) {
    this.userSessionSubject.next(session);
    localStorage.setItem('userSession', JSON.stringify(session));
  }

  getUserSession(): UserSession | null {
    if (this.userSessionSubject.value) {
      return this.userSessionSubject.value;
    }
    const stored = localStorage.getItem('userSession');
    if (stored) {
      const session = JSON.parse(stored) as UserSession;
      this.userSessionSubject.next(session);
      return session;
    }
    return null;
  }

  clearSession() {
    this.userSessionSubject.next(null);
    localStorage.removeItem('userSession');
  }

  isLoggedIn(): boolean {
    return this.getUserSession() !== null;
  }
}
