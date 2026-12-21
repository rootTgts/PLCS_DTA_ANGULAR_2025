import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DtaServiceService } from '../dta-service.service';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-display-pensioner',
    templateUrl: './display-pensioner.component.html',
    styleUrls: ['./display-pensioner.component.css'],
    standalone: false
})
export class DisplayPensionerComponent implements OnInit {
  ppoId:string='';
  astoCode:string='';
  pensionerDetails: any; 
  inputPhotoBase64: string = '';  
  departmentPhotoBase64: string = '';
  showReasonForm: boolean = false;  
  reason: string = ''; 

  constructor(
    private activatedRoute: ActivatedRoute,
    private pensionerService: DtaServiceService,
    private router: Router,
    private _location: Location,
    private toastr: ToastrService,
    private location: Location
  ) { }


  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      this.ppoId = params['ppoId']; // Extract pensionerId from the URL params  stoCode
      console.log('Pensioner ID:', this.ppoId);
      this.astoCode = localStorage.getItem('astoCode') || '';
      this.fetchPensionerDetails(this.ppoId);
    });
  }


  private saveVerificationStatus(status: string,mark:string): void {
    const requestId = `${this.ppoId}_${new Date().getTime()}`; 
    this.astoCode = localStorage.getItem('astoCode') || '';

    const requestBody = {
      ppoId: this.pensionerDetails.ppoId,
      status: status,
      code: this.astoCode,
      reMark:mark
    };
  
    this.pensionerService.saveAstoDetails(requestBody).subscribe({
      next: (response) => {
        this.pensionerDetails=response;
        console.log('Form submitted successfully:', response);
        this.router.navigate(['/view', this.astoCode]);

      },
      error: (error) => {
        console.error('Error during form submission:', error);
      },
      complete: () => {
        console.log('Request complete');
      }
    });
  }

  fetchPensionerDetails(ppoId: string): void {
    this.pensionerService.getPensionerById(ppoId).subscribe(
      (data) => {
        this.pensionerDetails = data; 
        console.log('Pensioner Details:', this.pensionerDetails);
        this.inputPhotoBase64 = this.pensionerDetails.inputPhoto;
        this.departmentPhotoBase64 = this.pensionerDetails.departmentPhoto;
      },
      (error) => {
        console.error('Error fetching pensioner details:', error);
      }
    );
  }

    // Mark the photos as verified
    markAsVerified(): void {
      console.log('Photos are verified');
       
      this.saveVerificationStatus('approved','');
      this.toastr.success('Photos are approved');
    }
  
    // Mark the photos as rejected
    markAsRejected(): void {
      console.log('Photos are rejected');
      
      this.showReasonForm = true;
      this.toastr.error('Photos are rejected');
  
    }
  
    // Function to handle form submission
    submitReason() {
      if (this.reason.trim()) {
        console.log('Reason:', this.reason);
        this.showReasonForm = false;
        this.saveVerificationStatus('Rejected',this.reason);
      } else {
        alert('Please provide a reason.');
      }

    }
    Back():void{
      this._location.back();
    }
    goBack(){
      this.location.back();
    }

}
