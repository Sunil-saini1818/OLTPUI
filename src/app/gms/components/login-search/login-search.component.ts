import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../services/login.service';
@Component({
  selector: 'app-login-search',
  templateUrl: './login-search.component.html',
  styleUrls: ['./login-search.component.css']
})
export class LoginSearchComponent {
searchForm: FormGroup;
  loginData: any = null;
  errorMsg: string = ' this a login error ';
  loading: boolean = false;

  constructor(private fb: FormBuilder, private loginService: LoginService) {
    this.searchForm = this.fb.group({
      userid: ['', Validators.required]
    });
  }

  onSearch() {
    if (this.searchForm.valid) {
      const userid = this.searchForm.get('userid')?.value;
      this.loading = true;
      this.errorMsg = '';
      this.loginService.getLoginById(userid).subscribe({
        next: (res) => {
          this.loginData = res;
          this.loading = false;
        },
        error: (err) => {
          this.errorMsg = 'User not found or error occurred.';
          this.loginData = null;
          this.loading = false;
        }
      });
    }
    alert('button work succesful')
  }



}
