import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserSession } from 'src/app/homeInterfaces/userSession';
import { AuthService } from 'src/app/homeServices/auth/auth.service';


@Component({
  selector: 'app-home-main-console',
  templateUrl: './home-main-console.component.html',
  styleUrls: ['./home-main-console.component.css']
})
export class HomeMainConsoleComponent implements OnInit {
  session: UserSession | null = null;
  userId: string = '';
  constructor(private authService: AuthService,private router: Router) {}

  ngOnInit(): void {
    this.session = this.authService.getUserSession();
  }

  logout() {
    this.authService.clearSession();
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }

  goToStudentLedger() {
    if (this.userId) {
      this.router.navigate(['homeMainConsole/student-ledger'], { queryParams: { userId: this.userId } });
    }
  }
}
