import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserSession } from 'src/app/homeInterfaces/userSession';
import { AuthService } from 'src/app/homeServices/auth/auth.service';
import { LoginService } from 'src/app/homeServices/login/login.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onLogin() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      this.loginService.checkPassword(username, password).subscribe({
        next: (session: UserSession) => {
          if (session) {
            this.authService.setUserSession(session);
             this.router.navigate(['/homeMainConsole']).then(() => {
            // Reload the page to reset state, prevent back button issues
            window.location.reload();
          });
          } else {
            this.errorMessage = 'Invalid username or password';
          }
        },
        error: () => {
          this.errorMessage = 'Login failed due to server error';
        }
      });
    }
  }
}
