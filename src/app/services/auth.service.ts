import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { HikingApiService } from './hiking-api.service';
import { AuthResponse } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<AuthResponse['user'] | null>(this.restoreUser());
  readonly token = signal<string | null>(localStorage.getItem('hiking_token'));

  constructor(private api: HikingApiService, private router: Router) {}

  login(email: string, password: string): Observable<AuthResponse> {
    return this.api.login(email, password).pipe(
      tap((response) => {
        this.persistAuth(response);
      })
    );
  }

  register(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.api.register({ name, email, password }).pipe(
      tap((response) => {
        this.persistAuth(response);
      })
    );
  }

  logout(): void {
    this.user.set(null);
    this.token.set(null);
    localStorage.removeItem('hiking_token');
    localStorage.removeItem('hiking_user');
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return !!this.token();
  }

  private persistAuth(response: AuthResponse): void {
    this.user.set(response.user);
    this.token.set(response.token);
    localStorage.setItem('hiking_token', response.token);
    localStorage.setItem('hiking_user', JSON.stringify(response.user));
  }

  private restoreUser(): AuthResponse['user'] | null {
    const stored = localStorage.getItem('hiking_user');
    return stored ? JSON.parse(stored) : null;
  }
}
