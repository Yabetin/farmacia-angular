import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// Importamos nuestros componentes y servicio
import { StockService } from './services/stock.service';
import { CatalogoComponent } from './components/catalogo/catalogo.component';
import { CarritoComponent } from './components/carrito/carrito.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CatalogoComponent, CarritoComponent],
  template: `
    <div style="padding:20px; font-family: sans-serif;">
      <h1>🏥 Farmacia Demo (Sin Errores)</h1>
      
      <div *ngIf="hayAlerta" style="background:red; color:white; padding:15px; text-align:center; font-weight:bold; margin-bottom:20px;">
        ⚠️ ¡ALERTA DE STOCK BAJO DETECTADA!
      </div>

      <div style="display:flex; gap:30px;">
        <div style="flex:1;">
          <h2>Inventario</h2>
          <app-catalogo 
            *ngFor="let p of inventario" 
            [producto]="p" 
            (onDispensar)="agregarAlCarrito($event)">
          </app-catalogo>
        </div>
        
        <div style="flex:1;">
          <app-carrito [items]="carrito"></app-carrito>
        </div>
      </div>
    </div>
  `
})
export class AppComponent implements OnInit {
  // Datos de prueba
  inventario = [
    { nombre: 'Paracetamol', stock: 10 },
    { nombre: 'Ibuprofeno', stock: 6 }, // Al bajar a 4 activará la alerta
    { nombre: 'Antibiótico', stock: 20 }
  ];
  
  carrito: any[] = [];
  hayAlerta = false;

  constructor(private stockService: StockService) {}

  ngOnInit() {
    // Nos suscribimos al servicio para escuchar cambios
    this.stockService.alerta$.subscribe(estado => {
      this.hayAlerta = estado;
    });
  }

  // Recibe el producto del hijo y lo guarda
  agregarAlCarrito(producto: any) {
    this.carrito.push(producto);
  }
}
