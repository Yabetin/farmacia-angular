import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="background:#eef; padding:10px; border:1px dashed blue;">
      <h3>🛒 Carrito</h3>
      <ul><li *ngFor="let item of items">{{ item.nombre }}</li></ul>
    </div>
  `
})
export class CarritoComponent {
  @Input() items: any[] = [];
}