import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DtaServiceService } from '../dta-service.service';
import { ToastrService } from 'ngx-toastr';
import { DtaStoServiceService } from '../dta-sto-service.service';

export interface AuthDetails {
  code: string,
  authenticate: boolean; 
  passwordChanged: string;
  token:string;
}


@Component({
    selector: 'app-sign-in-sto',
    templateUrl: './sign-in-sto.component.html',
    styleUrls: ['./sign-in-sto.component.css'],
    standalone: false
})
export class SignInStoComponent {

  stoCode: string = '';
  password: string = '';
  aStoCode: string = '';
  aStoPassword: string = '';

  constructor(
    private router: Router,
    private dtaService: DtaServiceService,
    private toastr: ToastrService,
    private dtaStoService:DtaStoServiceService
  ) { }

  onLogin() {
    if (!this.stoCode || !this.password) {
      this.toastr.error('Both fields are required', 'Error');
      return;
    }

    const loginRequest = {
      code: this.stoCode,
      password: this.password
    };

    this.dtaStoService.authSto(loginRequest).subscribe({
      next: (response: AuthDetails) => {
        if (response) {

          localStorage.setItem('token',response.token);
          localStorage.setItem('stoCode', response.code);

          if (response.authenticate == true && response.passwordChanged == 'true') {
            console.log(' user login sucessfull');
            this.toastr.success('Login successful!', 'Welcome');
            this.router.navigate(['/sto-view', response.code]);
          }
          else if (response.authenticate == true && response.passwordChanged == 'false') {
            this.router.navigate(['/sto-re-type-pass']);
          } else {
            this.toastr.error('Invalid officer code or password', 'Login Failed');
          }
        }

      },
      error: (error) => {
        console.error('Login failed:', error);
        this.toastr.error('An error occurred during login', 'Login Failed');
      }
    })
  }
  
onAstoLogin() {
  if (!this.aStoCode || !this.aStoPassword) {
    this.toastr.error('Both fields are required', 'Error');
    return;
  }

  const loginRequest = {
    code: this.aStoCode,
    password: this.aStoPassword
  };

  this.dtaService.authAsto(loginRequest).subscribe({
    next: (response: AuthDetails) => {
      if (response) {

        localStorage.setItem('token',response.token);
        localStorage.setItem('astoCode', response.code);

        if (response.authenticate == true && response.passwordChanged == 'true') {
          console.log(' user login sucessfull');
          this.toastr.success('Login successful!', 'Welcome');
          this.router.navigate(['/view', response.code]);
        }
        else if (response.authenticate == true && response.passwordChanged == 'false') {
          this.router.navigate(['/re-type-pass']);
        } else {
          this.toastr.error('Invalid officer code or password', 'Login Failed');
        }
      }

    },
    error: (error) => {
      console.error('Login failed:', error);
      this.toastr.error('An error occurred during login', 'Login Failed');
    }
  })
};
};


