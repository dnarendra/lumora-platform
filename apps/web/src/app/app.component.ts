import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
// import * as helpers from 'src/app/helpers';
// import * as dotenv from 'dotenv';
// dotenv.config();

// declare global {
//   interface Window {
//     dataLayer: any[];
//   }
// }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule],
  template: `
    <router-outlet></router-outlet>
  `
})
export class AppComponent { 
  year = new Date().getFullYear(); 
  constructor() {
  //   if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
  //     const gtagId = (import.meta as ImportMeta & { env: { GTAG?: string } }).env.GTAG;
  //     if (gtagId) {
  //       loadScript(`https://www.googletagmanager.com/gtag/js?id=${gtagId}`, () => {
  //         window.dataLayer = window.dataLayer || [];
  //         function gtag(...args: any[]) { window.dataLayer.push(args); }
  //         gtag('js', new Date());
  //         gtag('config', gtagId);
  //       });
  //     }
  //   }
   }
}

// function loadScript(url: string, onLoad: () => void): void {
//   if (typeof document === 'undefined') return;

//   const script = document.createElement('script');
//   script.src = url;
//   script.async = true;
//   script.onload = () => onLoad();
//   document.head.appendChild(script);
// }