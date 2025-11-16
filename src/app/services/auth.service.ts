import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RegisterModel } from '../interface/register-model';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { LoginModel } from '../interface/login-model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) {   }

  register(model:RegisterModel):Observable<string>{
 return this.http.post<string>(`${environment.baseUrl}/api/Auth/register`,model)
  }

  login(model:LoginModel):Observable<string>{
    return this.http.post<string>(`${environment.baseUrl}/api/Auth/login`,model)
  }
   savetoken(token:string){
    localStorage.setItem('token',token)
  }
  getToken(){
    return localStorage.getItem('token')
  }
  logout(){
    localStorage.removeItem('token')
  }
   isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
