import { CommonModule, NgOptimizedImage, TitleCasePipe, UpperCasePipe } from "@angular/common";
import { Component, DestroyRef, inject, signal } from "@angular/core";
import { RouterLink, RouterModule } from "@angular/router";
import { forkJoin, Subscription } from "rxjs";
import {
  Category,
  Product,
  Wattage,
  Applications,
  ColorTemperature,
} from "src/app/interface";
import { ProductService } from "src/app/services/product-service";

@Component({
  imports: [
    CommonModule,
    RouterLink,
    RouterModule,
    TitleCasePipe,
    UpperCasePipe
  ],
  standalone: true,
  selector: "product-page",
  styleUrl: "./product.css",
  templateUrl: "./product.html",
})
export class ProductPage {
  readonly productList = signal<Product[]>([]);
  readonly categoriesList = signal<Category[]>([]);
  readonly wattageList = signal<Wattage[]>([]);
  readonly applicationsList = signal<Applications[]>([]);
  readonly colorTemperatureList = signal<ColorTemperature[]>([]);

  readonly productService = inject(ProductService);
  readonly destroyRef = inject(DestroyRef);

  private readonly subscription: Subscription[] = [];

  constructor() {
    this.fetchProducts();
    this.destroyRef.onDestroy(() => {
      this.subscription.forEach((s) => {
        s.unsubscribe();
      });
    });
  }
  fetchProducts() {
    const productSub = this.productService.getAllListProducts();
    const categorySub = this.productService.getAllCategories();
    const applicationsSub = this.productService.getApplications();
    const colorTemperatureSub = this.productService.getColorTemperatureList();
    const wattageSub = this.productService.getWattageList();

    const subscription = forkJoin([
      productSub,
      categorySub,
      applicationsSub,
      colorTemperatureSub,
      wattageSub,
    ]).subscribe({
      next: ([
        products,
        categories,
        applications,
        colorTemperature,
        wattage,
      ]) => {
        const product = products["items"];
        const category = (categories as { items: Category[] }).items;
        const application = (applications as { items: Applications[] })[
          "items"
        ];
        const colorTemp = (
          colorTemperature as { items: ColorTemperature[] }
        )["items"];
        const watt = (wattage as { items: Wattage[] })["items"];
        this.productList.set(product);
        this.categoriesList.set(category);
        this.applicationsList.set(application);
        this.colorTemperatureList.set(colorTemp);
        this.wattageList.set(watt);
      },
      error: (err) => {
        console.log(err);
      },
    });
    this.subscription.push(subscription);
  }
  onCategoryChange(event: Event) {
    console.log(event);
  }
  onSelectionChange(event:Event) {
    console.log(event);
  }
}
