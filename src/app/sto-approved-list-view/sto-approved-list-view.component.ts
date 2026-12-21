import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DtaStoServiceService } from '../dta-sto-service.service';
import { Location } from '@angular/common';

@Component({
    selector: 'app-sto-approved-list-view',
    templateUrl: './sto-approved-list-view.component.html',
    styleUrls: ['./sto-approved-list-view.component.css'],
    standalone: false
})
export class StoApprovedListViewComponent implements OnInit {
  pensionerDetails:any[]=[];
  page=1;
  pageSize=12;
  stoCode:string='';
  status:string='approved';
  onPageChange(page:any){
    this.page=page;
  }

  constructor(
    private router:Router,
    private dtaservice:DtaStoServiceService,
    private location: Location
  ) { }

  ngOnInit(): void {
    const officerCodeFromRoute =localStorage.getItem('stoCode');
    if (officerCodeFromRoute) {
      this.stoCode = officerCodeFromRoute;
      console.log('Verifying Officer Code:', this.stoCode); 
      this.fetchPensionerDetails();
    } else {
      console.error(' Officer Code is missing in the route parameters');
    }
  }
  fetchPensionerDetails(): void {
    if (!this.stoCode) {
      console.error('Verifying officer code is required to fetch details');
      return;
    }
  
    this.dtaservice.getApprovedPensionerDetails(this.stoCode,this.status).subscribe({
      next: (response) => {
        this.pensionerDetails = response;
        console.log('Pensioner details fetched successfully:', response);
      },
      error: (error) => {
        console.error('Error fetching pensioner details:', error);
      },
      complete: () => {
        console.log('Request complete');
      }
    });
  }

  verifiedDisplayDetails(ppoId:string):any {
    this.router.navigate(['sto-approved-display',ppoId]); 
    
  }

  goBack(){
    this.location.back();
  }

  // downloadList() {
  //   this.dtaservice.downloadPensionerListVerified(this.stoCode).subscribe({
  //    next: (pdfBlob) => {
  //      this.triggerPdfDownload(pdfBlob,` "Verified_list".pdf`);
  //    },
  //    error: (error) => {
  //      console.error('Error downloading PDF:', error);
  //    }
    
  //   });
 
  //    }
  //    private triggerPdfDownload(pdfBlob: Blob, filename: string) {
  //      const url = window.URL.createObjectURL(pdfBlob);
  //      const a = document.createElement('a');
  //      a.href = url;
  //      a.download = filename;
  //      a.click();
  //      window.URL.revokeObjectURL(url); // Clean up
  //    }
}
