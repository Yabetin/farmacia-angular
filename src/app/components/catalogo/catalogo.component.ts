import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stock.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="border:1px solid #ccc; padding:10px; margin:5px;">
      <h3>{{ producto.nombre }}</h3>
      <p>Stock: {{ producto.stock }}</p>
      <button (click)="dispensar()" [disabled]="producto.stock === 0">
        Dispensar
      </button>
    </div>
  `
})
export class CatalogoComponent {
  @Input() producto: any;
  @Output() onDispensar = new EventEmitter<any>();

  constructor(private stockService: StockService) {}

  dispensar() {
    if (this.producto.stock > 0) {
      this.producto.stock--;
      this.onDispensar.emit(this.producto);
      this.stockService.verificar(this.producto.stock);
    }
  }
}
