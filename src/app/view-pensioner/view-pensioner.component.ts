import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DtaServiceService } from '../dta-service.service';
import { ActivatedRoute } from '@angular/router';


@Component({
    selector: 'app-view-pensioner',
    templateUrl: './view-pensioner.component.html',
    styleUrls: ['./view-pensioner.component.css'],
    standalone: false
})
export class ViewPensionerComponent implements OnInit {

  pensionerDetails:any[]=[]; //array to store pensioner details
  page=1;                    //current page for pagination
  pageSize=12;               //items per page for pagination 
  astoCode:any='';
  onPageChange(page:any){
    this.page=page;          //page change automatically after max pagesize
  }

  constructor(
    private router: Router,
    private dtaService: DtaServiceService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit() :void{
    const officerCodeFromRoute = this.route.snapshot.paramMap.get('astoCode');
    if (officerCodeFromRoute) {
      this.astoCode = officerCodeFromRoute;
      console.log('ASTO Officer Code:', this.astoCode); 
      this.fetchPensionerDetails();
    } else {
      console.error(' ASTO Code is missing in the route parameters');
    }
  }
  fetchPensionerDetails(): void {
    if (!this.astoCode) {
      console.error(' ASTO code is required to fetch details');
      return;
    }

    this.dtaService.getPensionerDetails(this.astoCode).subscribe({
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
    this.router.navigate(['view/display',ppoId]);

  }

  logout():void{
    localStorage.clear();
    this.router.navigate(['']);
  }
}
