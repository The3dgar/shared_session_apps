import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AdminAuthService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    const payload = {
      email,
      password,
    };

    return this.http.post(`${this.apiUrl}/auth/login`, payload);
  }

  checkSession(): Observable<any> {
    return this.http.get(`${this.apiUrl}/auth/me`).pipe(
      catchError((error) => {
        console.error('Sesión no válida o expirada:', error);
        return of({ isAuthenticated: false });
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/logout`, {});
  }
}
