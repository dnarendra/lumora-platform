import { Component } from "@angular/core";

@Component({
  selector: "pagenotfound",
    standalone: true,
    imports: [],
    template: `
    <section class="pagehero">
        <div class="eyebrow">LUMORA / EXPLORE</div>
        <h1>404</h1><p>Page not found</p>
    </section>
    <section class="section">
        <h2>Page not found</h2>
        <p class="copy">The page you are looking for does not exist. Please check the URL or return to the <a routerLink="/pages/home">home page</a>.</p>
    </section>
  `
})
export class PageNotFoundPage {
}