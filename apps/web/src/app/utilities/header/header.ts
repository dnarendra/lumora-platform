import { Router, RouterLink, RouterModule } from '@angular/router';
import { Component,inject } from '@angular/core';

@Component({
  imports: [RouterLink,RouterModule],
  standalone: true,
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {

  private readonly router= inject(Router);

  constructor() { 
    // this.router.events.subscribe((event) => {
    //   // Handle route change events here
    //   console.log('Route changed:', event);
    // });
  }

}
