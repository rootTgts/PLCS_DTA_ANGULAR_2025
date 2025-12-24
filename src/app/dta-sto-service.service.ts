import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthDetails } from './sign-in-sto/sign-in-sto.component';

@Injectable({
  providedIn: 'root'
})
export class DtaStoServiceService {
  
   private baseUrl = 'https://plcsdta.telangana.gov.in/api/';
 //private baseUrl = 'http://10.167.80.135:9092/stg/api/';

// 'https://plcsdta.telangana.gov.in/stg/api/'  //staging live url
// 'http://10.167.80.135:9092/stg/api/'  //staging local url

  constructor(private http: HttpClient) { }

  authSto(loginRequest:any):Observable<AuthDetails>{
    return this.http.post<AuthDetails>(`${this.baseUrl}sto/signin`,loginRequest);
  }

  
  changePassword(passwordData: { oldPassword: string; newPassword: string; confirmPassword: string; code: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}sto/password-change`, passwordData, {
      responseType: 'text' as 'json'
    });
  }

  getPensionerDetails(stoCode: string): Observable<any> {  
    return this.http.get<any>(`${this.baseUrl}sto/getPensioners/${stoCode}`, { responseType: 'json' as 'json' });
  }

  saveStoDetails(requestBody:any): Observable<any> {
    return this.http.post(`${this.baseUrl}sto/update`,requestBody, { responseType: 'text' });
    }

    getPensionerById(ppoId: string): Observable<any> {
      return this.http.get<any>(`${this.baseUrl}sto/getDetails/${ppoId}`, { responseType: 'json' as 'json' });
    }

    getApprovedPensionerDetails(stoCode:string,status:string):Observable<any>{
      const params = new HttpParams() 
      .set('stoid',stoCode)
      .set('status',status)
      return this.http.post(`${this.baseUrl}sto/status`,{}, { params });
    }
 

    downloadPDFBySto(ppoId: string): Observable<Blob> {
      const params = new HttpParams()
        .set('ppoId', ppoId)
      const headers = new HttpHeaders({
        'Accept': 'application/pdf'
      });
  
      // Make the HTTP GET request and expect a Blob response (PDF file)
      return this.http.get(`${this.baseUrl}download/DLC`, {
        headers,
        params,
        responseType: 'blob' // Important: expect a binary response
      });
    }
}
