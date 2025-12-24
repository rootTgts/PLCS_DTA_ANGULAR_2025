import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SignInStoComponent } from './sign-in-sto/sign-in-sto.component';
import { ViewPensionerComponent } from './view-pensioner/view-pensioner.component';
import { DisplayPensionerComponent } from './display-pensioner/display-pensioner.component';
import { VerifiedListViewComponent } from './approved-list-view/verified-list-view.component';
import { VerifiedDisplayComponent } from './approved-display/verified-display.component';
import { RejectedListViewComponent } from './rejected-list-view/rejected-list-view.component';
import { RejectedDisplayComponent } from './rejected-display/rejected-display.component';
import { ReTypePasswordComponent } from './re-type-password/re-type-password.component';
import { StoViewPensionerComponent } from './sto-view-pensioner/sto-view-pensioner.component';
import { StoDisplayPensionerComponent } from './sto-display-pensioner/sto-display-pensioner.component';
import { StoApprovedDisplayComponent } from './sto-approved-display/sto-approved-display.component';
import { StoApprovedListViewComponent } from './sto-approved-list-view/sto-approved-list-view.component';
import { StoRejectedListViewComponent } from './sto-rejected-list-view/sto-rejected-list-view.component';
import { StoRejectedDisplayComponent } from './sto-rejected-display/sto-rejected-display.component';
import { StoReTypePassComponent } from './sto-re-type-pass/sto-re-type-pass.component';


const routes: Routes = [
  {path:'',component:SignInStoComponent},
  
  {path:'view/:astoCode',component:ViewPensionerComponent},
  {path:'view/display/:ppoId',component:DisplayPensionerComponent},
  {path:'view/verification/:astoCode', component: ViewPensionerComponent}, 
  {path:'display',component:DisplayPensionerComponent},
  {path:'re-type-pass',component:ReTypePasswordComponent},
  {path:'verified-view',component:VerifiedListViewComponent},
  {path:'verified-display/:ppoId',component:VerifiedDisplayComponent},
  {path:'rejected-view',component:RejectedListViewComponent},
  {path:'rejected-display/:ppoId',component:RejectedDisplayComponent},
  
  {path:'sto-view/:stoCode',component:StoViewPensionerComponent},
  {path:'sto-display/:ppoId',component:StoDisplayPensionerComponent},
  {path:'sto-re-type-pass',component:StoReTypePassComponent},
  {path:'sto-approved-view',component:StoApprovedListViewComponent},
  {path:'sto-approved-display/:ppoId',component:StoApprovedDisplayComponent},
  {path:'sto-rejected-view',component:StoRejectedListViewComponent},
  {path:'sto-rejected-display/:ppoId',component:StoRejectedDisplayComponent}
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
