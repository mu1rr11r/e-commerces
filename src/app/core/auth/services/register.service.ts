import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {
  private readonly _httpclient=inject(HttpClient)

  signup(data:object):Observable<any>{
    return this._httpclient.post(`${environment.baseUrl}/api/v1/auth/signup`, data);
  }
  signin(data:object):Observable<any>{
    return this._httpclient.post(`${environment.baseUrl}/api/v1/auth/signin`, data);
}
 forgetPassword(data:object):Observable<any>{
  return this._httpclient.post(`${environment.baseUrl}/api/v1/auth/forgotPasswords`, data);
 }
 verifyResetPasswordToken(data:object):Observable<any>{
  return this._httpclient.post(`${environment.baseUrl}/api/v1/auth/verifyResetCode`, data);
}
resetPassword(data:object):Observable<any>{
  return this._httpclient.post(`${environment.baseUrl}/api/v1/auth/resetPassword`, data);
}
}
