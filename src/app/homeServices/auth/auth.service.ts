import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject } from 'rxjs';
import { UserSession } from 'src/app/homeInterfaces/userSession';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSessionSubject = new BehaviorSubject<UserSession | null>(null);
  userSession$ = this.userSessionSubject.asObservable();

  constructor(private cookieService: CookieService) {
    this.loadSessionFromCookie();
  }

  private loadSessionFromCookie() {
    const sessionStr = this.cookieService.get('userSession');
    if (sessionStr) {
      const session = JSON.parse(sessionStr) as UserSession;
      this.userSessionSubject.next(session);
    }
  }

  setUserSession(session: UserSession) {
    this.userSessionSubject.next(session);
    this.cookieService.set('userSession', JSON.stringify(session), { secure: true, sameSite: 'Lax' });
  }

  getUserSession(): UserSession | null {
    return this.userSessionSubject.value;
  }

  clearSession() {
    this.userSessionSubject.next(null);
    this.cookieService.delete('userSession');
  }

  isLoggedIn(): boolean {
    return this.getUserSession() !== null;
  }
}
