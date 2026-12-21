import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DtaServiceService } from '../dta-service.service';
import { Location } from '@angular/common';

@Component({
    selector: 'app-rejected-list-view',
    templateUrl: './rejected-list-view.component.html',
    styleUrls: ['./rejected-list-view.component.css'],
    standalone: false
})
export class RejectedListViewComponent implements OnInit {
  pensionerDetails:any[]=[];
  page=1;
  pageSize=12;
  astoCode:string='';
  status:string='rejected';
  onPageChange(page:any){
    this.page=page;
  }

  constructor(
    private router:Router,
    private dtaservice:DtaServiceService,
    private location:Location
  ) { }

  ngOnInit(): void {
    const officerCodeFromRoute =localStorage.getItem('astoCode');
    if (officerCodeFromRoute) {
      this.astoCode = officerCodeFromRoute;
      console.log('Verifying Officer Code:', this.astoCode); 
      this.fetchPensionerDetails();
    } else {
      console.error('Verifying Officer Code is missing in the route parameters');
    }
  }

  fetchPensionerDetails(): void {
    if (!this.astoCode) {
      console.error('Verifying officer code is required to fetch details');
      return;
    }
  
    this.dtaservice.getVerifiedPensionerDetails(this.astoCode,this.status).subscribe({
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

  rejectedDisplayDetails(ppoId:string):any {
    this.router.navigate(['rejected-display',ppoId]); 
    
  }

  goBack(){
    this.location.back();
  }

  // downloadList() {
  //   this.dtaservice.downloadPensionerListRejected(this.astoCode).subscribe({
  //    next: (pdfBlob) => {
  //      this.triggerPdfDownload(pdfBlob,` "Rejected_list".pdf`);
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
