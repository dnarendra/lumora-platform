import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="pagehero"><div class="eyebrow">LUMORA / EXPLORE</div><h1>{{title}}</h1><p>{{intro}}</p></section>
    <section class="section"><h2>{{intro}}</h2><p class="copy">{{body}}</p><a class="button gold" routerLink="/contact">Talk to our team ↗</a></section>
  `
})
export class InfoPage {
  private readonly route = inject(ActivatedRoute);
  title = this.route.snapshot.data['title'] as string;
  intro = this.route.snapshot.data['intro'] as string;
  body = this.route.snapshot.data['body'] as string;
}
