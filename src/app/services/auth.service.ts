import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface TmsUser {
  displayName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<TmsUser | null>(null);

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<TmsUser> {
    return this.http
      .post<TmsUser>('/api/1/auth/login', {
        username,
        password
      })
      .pipe(
        tap(user => this.currentUser.set(user))
      );
  }

  loadCurrentUser(): Observable<TmsUser> {
    return this.http
      .get<TmsUser>('/api/1/auth/me')
      .pipe(
        tap(user => this.currentUser.set(user))
      );
  }

  logout(): void {
    this.currentUser.set(null);
  }

  hasRole(role: string): boolean {
    const user = this.currentUser();

    return user?.role === role || user?.role === 'Admin';
  }
}