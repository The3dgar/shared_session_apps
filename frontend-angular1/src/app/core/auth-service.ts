import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, of, tap } from 'rxjs';

import { environment } from '../../environments/environment';

interface User {
  name: string;
  role: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = environment.apiUrl;

  private userDataSubject = new BehaviorSubject<User | null>(null);
  public userData$ = this.userDataSubject.asObservable();

  constructor(private http: HttpClient) {}

  checkSession(): Observable<any> {
    return this.http.get(`${this.apiUrl}/auth/me`).pipe(
      tap((response: any) => {
        if (response.isAuthenticated) {
          this.userDataSubject.next({ name: response.name, role: response.role });
        }
      }),
      catchError((error) => {
        console.error('Sesión no válida o expirada:', error);
        this.userDataSubject.next(null);
        return of({ isAuthenticated: false });
      })
    );
  }
}
