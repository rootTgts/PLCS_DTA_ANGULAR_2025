import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DtaStoServiceService } from '../dta-sto-service.service';
import { Location } from '@angular/common'; 


@Component({
    selector: 'app-sto-approved-display',
    templateUrl: './sto-approved-display.component.html',
    styleUrls: ['./sto-approved-display.component.css'],
    standalone: false
})
export class StoApprovedDisplayComponent implements OnInit {
  pensionerDetails: any; // To hold the individual pensioner details
  inputPhotoBase64: string = '';  // To store the base64 input photo
  departmentPhotoBase64: string = '';
  ppoId:string='';
  stoCode:string='';
  errorMessage: string = '';

  constructor(
        private activatedRoute: ActivatedRoute,
        private pensionerService: DtaStoServiceService,
        private location: Location
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      this.ppoId = params['ppoId']; // Extract pensionerId from the URL params  stoCode
      console.log('Pensioner ID:', this.ppoId);
      this.stoCode = localStorage.getItem('stoCode') || '';
      this.fetchPensionerDetailsStoApproved(this.ppoId);
    });
  }

  fetchPensionerDetailsStoApproved(ppoId: string): void {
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

  GeneratedownloadPDF(){
    this.downloadPDF(this.ppoId);
  }
  downloadPDF(ppoId:string){
    this.pensionerService.downloadPDFBySto(this.ppoId).subscribe({
      next: (pdfBlob) => {
        this.triggerPdfDownload(pdfBlob, `${ppoId}.pdf`);
      },
      error: (error) => {
        console.error('Error downloading PDF:', error);
        this.errorMessage = 'Failed to download PDF. Please try again.';
      }
    });
  
  }
  private triggerPdfDownload(pdfBlob: Blob, filename: string) {
    const url = window.URL.createObjectURL(pdfBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url); // Clean up
  }

  goBack(){
    this.location.back();
  }

}
