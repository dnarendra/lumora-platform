import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';

const API = environment.apiUrl;
export interface User { id: string; name: string; email: string; role: 'customer'|'dealer'|'admin'; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  readonly user = signal<User|null>(null);
  private csrfToken = '';

  async getCsrf(): Promise<void> {
    const result = await firstValueFrom(this.http.get<{csrfToken:string}>(`${API}/auth/csrf`, { withCredentials:true }));
    this.csrfToken = result.csrfToken;
  }
  private headers() { return new HttpHeaders({ 'X-CSRF-Token': this.csrfToken }); }

  async login(email:string, password:string) {
    await this.getCsrf();
    const result = await firstValueFrom(this.http.post<{user:User}>(`${API}/auth/login`, {email,password}, {headers:this.headers(), withCredentials:true}));
    this.user.set(result.user);
  }
  async register(name:string,email:string,password:string) {
    await this.getCsrf();
    const result = await firstValueFrom(this.http.post<{user:User}>(`${API}/auth/register`, {name,email,password}, {headers:this.headers(), withCredentials:true}));
    this.user.set(result.user);
  }
  async forgotPassword(email:string) {
    await this.getCsrf();
    return firstValueFrom(this.http.post(`${API}/auth/forgot-password`, {email}, {headers:this.headers(), withCredentials:true}));
  }
  async resetPassword(token:string,password:string) {
    await this.getCsrf();
    return firstValueFrom(this.http.post(`${API}/auth/reset-password`, {token,password}, {headers:this.headers(), withCredentials:true}));
  }
  async logout() {
    await this.getCsrf();
    await firstValueFrom(this.http.post(`${API}/auth/logout`, {}, {headers:this.headers(), withCredentials:true}));
    this.user.set(null);
  }
  async loadMe() {
    try {
      const result = await firstValueFrom(this.http.get<{user:User}>(`${API}/auth/me`, {withCredentials:true}));
      this.user.set(result.user);
      return true;
    } catch { this.user.set(null); return false; }
  }
}
