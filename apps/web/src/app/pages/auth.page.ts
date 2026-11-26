import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="auth-bg"><form class="auth-card" (ngSubmit)="submit()">
      <div class="eyebrow dark">LUMORA ACCOUNT</div><h1>{{heading}}</h1><p>{{subtitle}}</p>
      @if (mode === 'register') { <label>Full name<input name="name" [(ngModel)]="name" required minlength="2" maxlength="100" autocomplete="name"></label> }
      @if (mode !== 'reset') { <label>Email address<input name="email" type="email" [(ngModel)]="email" required maxlength="254" autocomplete="email"></label> }
      @if (mode === 'reset') { <label>Reset token<input name="token" [(ngModel)]="token" required autocomplete="off"></label> }
      @if (mode === 'login' || mode === 'register' || mode === 'reset') { <label>Password<input name="password" type="password" [(ngModel)]="password" required minlength="12" maxlength="128" [autocomplete]="mode === 'login' ? 'current-password' : 'new-password'"></label> }
      <button class="button gold full" [disabled]="busy">{{buttonText}}</button>
      <p class="status" aria-live="polite">{{message}}</p>
      <div class="links"><a routerLink="/login">Sign in</a><a routerLink="/register">Create account</a><a routerLink="/forgot-password">Forgot password?</a></div>
    </form></section>
  `
})
export class AuthPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private auth = inject(AuthService);
  mode = this.route.snapshot.data['mode'] as string;
  name=''; email=''; password=''; token=''; message=''; busy=false;
  get heading(){return ({login:'Welcome back',register:'Create your account',forgot:'Forgot password?',reset:'Set a new password'} as Record<string,string>)[this.mode] || 'LUMORA account';}
  get subtitle(){return ({login:'Sign in to your LUMORA account.',register:'Create an account to connect with LUMORA.',forgot:'Enter your account email to request a secure reset link.',reset:'Choose a new password for your account.'} as Record<string,string>)[this.mode] || '';}
  get buttonText(){return ({login:'Sign in',register:'Create account',forgot:'Request reset link',reset:'Update password'} as Record<string,string>)[this.mode] || 'Continue';}
  async submit(){
    this.busy=true; this.message='';
    try {
      if(this.mode==='login'){await this.auth.login(this.email,this.password); await this.router.navigateByUrl('/account');}
      else if(this.mode==='register'){await this.auth.register(this.name,this.email,this.password); await this.router.navigateByUrl('/account');}
      else if(this.mode==='forgot'){await this.auth.forgotPassword(this.email); this.message='If an account matches that address, reset instructions will be sent.';}
      else if(this.mode==='reset'){await this.auth.resetPassword(this.token,this.password); this.message='Password updated. Please sign in.';}
    } catch { this.message='Unable to complete the request. Check the details and try again.'; }
    finally {this.busy=false;}
  }
}
