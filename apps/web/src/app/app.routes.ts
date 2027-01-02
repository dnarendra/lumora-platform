import { Routes } from '@angular/router';

import { InfoPage } from './pages/info.page';
import { AuthPage } from './pages/auth.page';
import { authGuard, adminGuard } from './core/auth.guard';
import { ProductPage } from './pages/product/product';
import { Layout } from 'src/app/utilities/layout/layout';
import { PageNotFoundPage } from './pages/pagenotfound';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pages' },
  { path:'auth',loadComponent:()=>import('./auth/auth').then((m)=>m.Auth),children:[
      { path:'', redirectTo:'login', pathMatch:'full'},
      { path: 'login', loadComponent:()=>import('./auth/login/login').then((m)=>m.Login), data: { mode: 'login',title:"Login" ,intro:"Login to Access Lumora Portal",body:"Access the Lumora Portal & Features" } },
      { path: 'register', loadComponent:()=>import('./auth/register/register').then((m)=>m.Register), data: { mode:'register', title: 'Register' ,intro:"Register to Access Lumora Portal",body:"Register for acccess the Lumora Portal & Features" } },
      { path: 'forgot-password', loadComponent:()=>import('./auth/forgot-password/forgot-password').then((m)=>m.ForgotPassword), data: { mode:'forgot-password', title: 'Forgot Password', intro:"Recover the Forgotten Passwords",body:"Recovers the access password for Lumora"} },
      { path: 'reset-password', loadComponent:()=>import('./auth/reset-password/reset-password').then((m)=>m.ResetPassword), data: { mode:'reset-password', title: 'Reset Password', intro:"Reset the Access Lumora Portal",body:"Resets the Access to Lumora Portal & Features" } },
    ]
  },
  { path: 'pages', loadComponent:()=>import('./utilities/layout/layout').then((m)=>m.Layout) , children: [
      { path: '', pathMatch: "full", redirectTo: 'home' },
      { path: 'home', loadComponent: () => import('./pages/homepage/homepage').then(m => m.Homepage), data: { title: 'LUMORA', intro: 'Engineered for everyday brilliance.', body: 'Discover lighting designed to shape spaces, elevate experiences and bring clarity to every corner.' } },
      { path: 'products',  loadComponent: () => import('./pages/product/product').then(m => m.ProductPage), data: { title: 'Product collections', intro: 'Find the right light for your space.', body: 'Indoor · Outdoor · Decorative · Commercial · Smart · Industrial' } },
       { path: 'products:id', loadComponent: () => import('./pages/product/product').then(m => m.ProductPage), data: { title: 'Product collections', intro: 'Find the right light for your space.', body: 'Indoor · Outdoor · Decorative · Commercial · Smart · Industrial' } }
    ]
  },
  // { path: 'about', component: InfoPage, data: { title: 'About LUMORA', intro: 'Thoughtful lighting. Brighter spaces.', body: 'LUMORA brings together considered design, practical performance and a curiosity for what comes next.' } },
  // { path: 'products', component: InfoPage, data: { title: 'Lighting collections', intro: 'Find the right light for your space.', body: 'Indoor · Outdoor · Decorative · Commercial · Smart · Industrial' } },
  // { path: 'solutions', component: InfoPage, data: { title: 'Lighting solutions', intro: 'One lighting partner. Many possibilities.', body: 'Residential · Office · Retail · Industrial · Outdoor · Smart spaces' } },
  // { path: 'projects', component: InfoPage, data: { title: 'Projects', intro: 'Spaces transformed through light.', body: 'Project portfolio content can be managed through the future admin workspace.' } },
  // { path: 'contact', component: InfoPage, data: { title: 'Contact LUMORA', intro: 'Let’s make something brighter.', body: 'Connect the enquiry form to the LUMORA API to receive customer and project enquiries.' } },
  
  // { path: 'account', component: InfoPage, canActivate: [authGuard], data: { title: 'My account', intro: 'Your LUMORA account', body: 'Your account session is protected by server-managed cookies.' } },
  // { path: 'admin', component: InfoPage, canActivate: [adminGuard], data: { title: 'LUMORA administration', intro: 'Manage the lighting catalogue and enquiries.', body: 'Admin-only route. Add inventory, user management and audit-log screens here.' } },
  { path: '**', loadComponent: () => import('./pages/pagenotfound').then(m => m.PageNotFoundPage), data: { title: 'Page not found', intro: '404', body: 'The page you are looking for does not exist. Please check the URL or return to the home page.' } }
];
