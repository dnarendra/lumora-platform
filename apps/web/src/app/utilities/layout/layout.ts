import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  imports: [Footer, Header, RouterModule, RouterOutlet],
  standalone: true,
  selector: 'layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
}
