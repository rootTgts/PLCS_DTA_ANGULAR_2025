import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DtaStoServiceService } from '../dta-sto-service.service';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-sto-view-pensioner',
    templateUrl: './sto-view-pensioner.component.html',
    styleUrls: ['./sto-view-pensioner.component.css'],
    standalone: false
})
export class StoViewPensionerComponent implements OnInit {

  pensionerDetails:any[]=[]; //array to store pensioner details
  page=1;                    //current page for pagination
  pageSize=12;               //items per page for pagination 
  stoCode:any='';
  onPageChange(page:any){
    this.page=page;          //page change automatically after max pagesize
  }


  constructor(
        private router: Router,
        private dtaStoService: DtaStoServiceService,
        private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    const officerCodeFromRoute = this.route.snapshot.paramMap.get('stoCode');
    if (officerCodeFromRoute) {
      this.stoCode = officerCodeFromRoute;
      console.log('STO Officer Code:', this.stoCode); 
      this.fetchPensionerDetails();
    } else {
      console.error(' STO Code is missing in the route parameters');
    }
  }

  fetchPensionerDetails(): void {
    if (!this.stoCode) {
      console.error(' STO code is required to fetch details');
      return;
    }

    this.dtaStoService.getPensionerDetails(this.stoCode).subscribe({
      next: (response) => {
        this.pensionerDetails = response;
        console.log('Pensioner details fetched successfully:', this.pensionerDetails);
      },
      error: (error) => {
        console.error('Error fetching pensioner details:', error);
      },
      complete: () => {
        console.log('Request complete');
      }
    });
  }
    displayDetails(ppoId:string): void {
      this.router.navigate(['sto-display',ppoId]);

    }

    logout():void{
      localStorage.clear();
      this.router.navigate(['']);
    }
}
