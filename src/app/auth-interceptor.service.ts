import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('Interceptor: outgoing request ->', req.url);

    const token = localStorage.getItem('token');

    // If no token yet (before login), just forward request
    if (!token) {
      console.log('Interceptor: no token in localStorage, sending request without Authorization header');
      return next.handle(req);
    }

    // Skip adding token for login or OTP APIs (they must work without JWT)
    if (
      req.url.includes('/signin')
    ) {
      console.log('Interceptor: signin request, not adding Authorization header');
      return next.handle(req);
    }

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    console.log('Interceptor: added Authorization header and forwarding request');
    return next.handle(authReq);
  }
}
