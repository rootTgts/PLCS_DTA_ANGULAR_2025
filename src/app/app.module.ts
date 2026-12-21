import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SignInStoComponent } from './sign-in-sto/sign-in-sto.component';
import { ViewPensionerComponent } from './view-pensioner/view-pensioner.component';
import { DisplayPensionerComponent } from './display-pensioner/display-pensioner.component';
import { HeaderComponent } from './header/header.component';
import { VerifiedListViewComponent } from './approved-list-view/verified-list-view.component';
import { VerifiedDisplayComponent } from './approved-display/verified-display.component';
import { RejectedListViewComponent } from './rejected-list-view/rejected-list-view.component';
import { RejectedDisplayComponent } from './rejected-display/rejected-display.component';
import { ToastrModule } from 'ngx-toastr';
import { HttpClient, HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ReTypePasswordComponent } from './re-type-password/re-type-password.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoViewPensionerComponent } from './sto-view-pensioner/sto-view-pensioner.component';
import { StoDisplayPensionerComponent } from './sto-display-pensioner/sto-display-pensioner.component';
import { StoApprovedListViewComponent } from './sto-approved-list-view/sto-approved-list-view.component';
import { StoApprovedDisplayComponent } from './sto-approved-display/sto-approved-display.component';
import { StoRejectedListViewComponent } from './sto-rejected-list-view/sto-rejected-list-view.component';
import { StoRejectedDisplayComponent } from './sto-rejected-display/sto-rejected-display.component';
import { StoReTypePassComponent } from './sto-re-type-pass/sto-re-type-pass.component';
import { AuthInterceptorService } from './auth-interceptor.service';

@NgModule({ declarations: [
        AppComponent,
        SignInStoComponent,
        ViewPensionerComponent,
        DisplayPensionerComponent,
        HeaderComponent,
        VerifiedListViewComponent,
        VerifiedDisplayComponent,
        RejectedListViewComponent,
        RejectedDisplayComponent,
        ReTypePasswordComponent,
        StoViewPensionerComponent,
        StoDisplayPensionerComponent,
        StoApprovedListViewComponent,
        StoApprovedDisplayComponent,
        StoRejectedListViewComponent,
        StoRejectedDisplayComponent,
        StoReTypePassComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        FormsModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        RouterModule,
        AppRoutingModule,
        NgxPaginationModule,
        ToastrModule.forRoot({
            timeOut: 3000,
            positionClass: 'toast-top-right', // Options: toast-top-right, toast-bottom-right, etc.
            preventDuplicates: true,
            closeButton: true,
            progressBar: true, // Shows a progress bar
        }),
        ToastrModule.forRoot()], providers: [
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptorService,
            multi: true
        },
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule { }
