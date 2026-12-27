import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { UserLogin, Register, UserResponse, LoginResponse } from '../models/auth';
import { Observable, tap } from 'rxjs';

@Service()
export class Auth {
    private http = inject(HttpClient);
    private apiUrlRegister = "http://localhost:5089/api/auth/register";
    private apiUrlLogin = "http://localhost:5089/api/auth/login";

    register(data: Register): Observable<UserResponse> {
        var res =  this.http.post<UserResponse>(this.apiUrlRegister, data);

        return res;
    }
    
    login(data: UserLogin): Observable<LoginResponse>{
        var res =  this.http.post<LoginResponse>(this.apiUrlLogin, data).pipe(
            tap(res => localStorage.setItem('token', res.token))
        );

        return res;
    }

    logout() {
        localStorage.removeItem('token');
    }
}
