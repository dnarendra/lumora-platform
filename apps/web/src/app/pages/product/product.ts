import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { Product } from 'src/app/interface';

@Component({
  imports: [CommonModule,RouterLink,RouterModule],
  standalone: true,
  selector: 'product-page',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class ProductPage {

  readonly productList=signal<Product[]>([]);


  constructor() {

  }
}
