import { Component, ElementRef, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'modal',
  styleUrl: './modal.css',
  templateUrl: './modal.html',
})
export class Modal {

  private readonly el:ElementRef=inject(ElementRef);
  private readonly document:Document=inject(Document);

  constructor() {

    this.attachContainer();
  }

  attachContainer() {
    const container= document.createElement('div') as HTMLDivElement;
    container.setAttribute('id','modal-container');
    console.log(this.document);
    this.document.body.appendChild(container);
  }
}
