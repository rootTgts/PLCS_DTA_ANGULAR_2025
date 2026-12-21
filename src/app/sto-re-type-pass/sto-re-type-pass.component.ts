import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DtaStoServiceService } from '../dta-sto-service.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-sto-re-type-pass',
    templateUrl: './sto-re-type-pass.component.html',
    styleUrls: ['./sto-re-type-pass.component.css'],
    standalone: false
})
export class StoReTypePassComponent implements OnInit  {


  passwordForm: FormGroup;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  code: string | null = null;

  constructor(private fb: FormBuilder,private pensionerService: DtaStoServiceService,
    private router: Router,private toastr:ToastrService) {
    this.passwordForm = this.fb.group({
      oldPassword: [''],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: [''],
      code: [''] 
    });
  }
  
  ngOnInit(): void {
    this.code = localStorage.getItem('stoCode');
    console.log(this.code);
    this.passwordForm.patchValue({ code: this.code }); 
  }

  onSubmit() {

    const { newPassword, confirmPassword } = this.passwordForm.value;


    if(newPassword === null || newPassword === ''|| confirmPassword === null || confirmPassword === ''){
      console.log('An error...');
      this.errorMessage = 'New password and confirm password do not empty.';
      this.toastr.error('All fields are required');
      return;
    }

    this.pensionerService.changePassword(this.passwordForm.value).subscribe({next: (response) => {
      console.log('Server Response:', response);

        console.log('Password Changed successful');
        console.log('sto Code:', this.code);
        this.router.navigate(['']);
      
    },
    error: (error: HttpErrorResponse) => {
      console.error('Error during submission:', error);

        console.log('An error occurred. Please try again later.');
        this.toastr.error('Inavlid ');
    
    },
    complete: () => {
      console.log('password changed successfully');
      this.toastr.success('Password changed successfully!');
    },
  });
}

}