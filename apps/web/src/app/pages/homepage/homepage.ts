import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { Product } from 'src/app/interface';

@Component({
  imports: [RouterLink, RouterModule, CommonModule],
  selector: "homepage",
  standalone: true,
  styleUrl: "./homepage.css",
  templateUrl: "./homepage.html",
})
export class Homepage {
  readonly productList = signal<Product[]>([]);
  readonly pageText: Record<string, string> = {};
  categories = [
    {
      no: "01",
      name: "Indoor lighting",
      desc: "Downlights, panels and LED essentials",
    },
    {
      no: "02",
      name: "Outdoor lighting",
      desc: "Architectural, landscape and area lighting",
    },
    {
      no: "03",
      name: "Decorative lighting",
      desc: "Pendants, profiles and ambient accents",
    },
    {
      no: "04",
      name: "Commercial lighting",
      desc: "Lighting for productive environments",
    },
    {
      no: "05",
      name: "Smart lighting",
      desc: "Connected control and adaptable ambience",
    },
    {
      no: "06",
      name: "Industrial lighting",
      desc: "Purpose-built lighting concepts",
    },
  ];
  constructor() {
    this.loadProducts();
  }
  loadConstants() {
    const result = fetch("../assets/json/pageText.json")
      .then((response) => response.json())
      .catch((err) => console.log(err));
    console.log(result);
    // for (const key in result['home']) {
    //   this.pageText[key] = helpers.PageText[key as keyof typeof helpers.PageText];
    // }
  }
  loadProducts() {}
}
function loadScript(url: string, onLoad: () => void): void {
  if (typeof document === 'undefined') return;

  const script = document.createElement('script');
  script.src = url;
  script.async = true;
  script.onload = () => onLoad();
  document.head.appendChild(script);
}

