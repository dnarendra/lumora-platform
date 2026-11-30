import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from 'src/app/interface';
import { ProductService } from 'src/app/services/product-service';
import { Modal } from 'src/app/utilities/modal/modal';


@Component({
  imports: [RouterLink, RouterModule, CommonModule],
  selector: "homepage",
  standalone: true,
  styleUrl: "./homepage.css",
  templateUrl: "./homepage.html",
})
export class Homepage {
  readonly productList = signal<Product[]>([]);
  readonly productService=inject(ProductService);
  readonly destroyRef=inject(DestroyRef);
  readonly subsciption:Subscription[]=[];

  constructor() {
    this.loadProducts();
    this.destroyRef.onDestroy(()=>{
      this.subsciption.forEach((s)=>{
        s.unsubscribe();
      });
    });
  }
  
  loadProducts() {
    const productSub=this.productService.getAllListProducts().subscribe({
      next:(response)=>{
        const product=response['items'];
        this.productList.set(product);
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.subsciption.push(productSub);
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

