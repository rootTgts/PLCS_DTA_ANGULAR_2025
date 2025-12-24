import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthDetails } from './sign-in-sto/sign-in-sto.component';

@Injectable({
  providedIn: 'root'
})
export class DtaServiceService {

   private baseUrl = 'https://plcsdta.telangana.gov.in/api/'; 
 //private baseUrl = 'http://10.167.80.135:9092/stg/api/';

// 'https://plcsdta.telangana.gov.in/stg/api/'  //staging live url
// 'http://10.167.80.135:9092/stg/api/'  //staging local url

  constructor( private http: HttpClient) { }

  authAsto(loginRequest:any):Observable<AuthDetails>{
    return this.http.post<AuthDetails>(`${this.baseUrl}asto/signin`,loginRequest);
  }

  changePassword(passwordData: { oldPassword: string; newPassword: string; confirmPassword: string; code: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}asto/password-change`, passwordData, {
      responseType: 'text' as 'json'
    });
  }

  getPensionerDetails(astoCode: string): Observable<any> {  
    return this.http.get<any>(`${this.baseUrl}asto/getPensioners/${astoCode}`, { responseType: 'json' as 'json' });
  }

  getPensionerById(ppoId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}asto/getDetails/${ppoId}`, { responseType: 'json' as 'json' });
  }
  
  saveAstoDetails(requestBody:any): Observable<any> {
  return this.http.post(`${this.baseUrl}asto/update`,requestBody, { responseType: 'text' });
  }
 
  getVerifiedPensionerDetails(astoCode:string,status:string):Observable<any>{
    const params = new HttpParams() 
    .set('astoid',astoCode)
    .set('status',status)
    return this.http.post(`${this.baseUrl}asto/status`,{}, { params });
  }

  // downloadPensionerListVerified(astoCode:string):Observable<Blob>{
  //   return this.http.get<any>(`${this.baseUrl}`,{ responseType: 'json' as 'json' });
  // }

  // downloadPensionerListRejected(astoCode:string):Observable<Blob>{
  //   return this.http.get<any>(`${this.baseUrl}`,{ responseType: 'json' as 'json' });
  // }



  downloadPDFByAsto(ppoId: string): Observable<Blob> {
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

