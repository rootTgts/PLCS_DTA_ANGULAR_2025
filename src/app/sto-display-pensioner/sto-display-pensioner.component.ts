import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { DtaStoServiceService } from '../dta-sto-service.service';

@Component({
    selector: 'app-sto-display-pensioner',
    templateUrl: './sto-display-pensioner.component.html',
    styleUrls: ['./sto-display-pensioner.component.css'],
    standalone: false
})
export class StoDisplayPensionerComponent implements OnInit {
  ppoId:string='';
  stoCode:string='';
  pensionerDetails: any; 
  inputPhotoBase64: string = '';  
  departmentPhotoBase64: string = '';
  showReasonForm: boolean = false;  
  reason: string = ''; 

  constructor(
        private activatedRoute: ActivatedRoute,
        private pensionerService: DtaStoServiceService,
        private router: Router,
        private _location: Location,
        private toastr: ToastrService,
        private location: Location
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      this.ppoId = params['ppoId']; // Extract pensionerId from the URL params  stoCode
      console.log('Pensioner ID:', this.ppoId);
      this.stoCode = localStorage.getItem('stoCode') || '';
      this.fetchPensionerDetails(this.ppoId);
    });
  }

  private saveVerificationStatus(status: string,mark:string): void {
    const requestId = `${this.ppoId}_${new Date().getTime()}`; 
    this.stoCode = localStorage.getItem('stoCode') || '';

    const requestBody = {
      ppoId: this.pensionerDetails.ppoId,
      status: status,
      code: this.stoCode,
      reMark:mark
    };

    this.pensionerService.saveStoDetails(requestBody).subscribe({
      next: (response) => {
        this.pensionerDetails=response;
        console.log('Form submitted successfully:', response);
        this.router.navigate(['/sto-view', this.stoCode]);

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
      }
    
      // Function to handle form submission
      submitReason() {
        if (this.reason.trim()) {
          console.log('Reason:', this.reason);
          this.showReasonForm = false;
          this.saveVerificationStatus('Rejected',this.reason);
          this.toastr.error('Photos are rejected');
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
