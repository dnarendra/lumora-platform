import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  imports: [ RouterOutlet],
  styleUrl: './auth.css',
  template: `
    <div class="auth-shell">
      <!-- <div class="auth-strip">✦ &nbsp; <strong>Go Green with LUMORA</strong> — Sustainable lighting for a better planet</div>
      <header class="auth-header">
        <a class="wordmark" routerLink="/pages/home" aria-label="LUMORA home">
          <span>LUMOR<b>A</b></span><small>ILLUMINATING A BRIGHTER TOMORROW</small>
        </a>
        <a class="home-link" routerLink="/pages/home">← &nbsp; Back to home</a>
      </header> -->
      <main class="auth-main">
        <div class="auth-frame" [class.slideshow-view]="showLightingSlideshow()">
          <aside class="light-panel">
            <div class="panel-top"><span>✦</span> LED LIGHTING SOLUTIONS</div>
            <div class="panel-bottom"><span class="panel-rule"></span>
              <h2>Lighting the future, responsibly.</h2>
              <p>Smart, efficient and sustainable lighting for every space.</p>
            </div>
          </aside>
          <section class="auth-form"><router-outlet /></section>
        </div>
      </main>
      <!-- <footer class="auth-footer"><span>© LUMORA. All rights reserved.</span><span>Lighting, reimagined.</span></footer> -->
    </div>
  `
})
export class Auth {
  private readonly router = inject(Router);
  private readonly navigation = toSignal(this.router.events.pipe(filter(event => event instanceof NavigationEnd)));
  readonly showLightingSlideshow = computed(() => {
    const url = this.navigation()?.urlAfterRedirects ?? this.router.url;
    const path = url.split(/[?#]/)[0];
    return path === '/auth/login' || path === '/auth/forgot-password';
  });
}
