import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private alertaSource = new BehaviorSubject<boolean>(false);
  alerta$ = this.alertaSource.asObservable();

  verificar(cantidad: number) {
    this.alertaSource.next(cantidad < 5);
  }
}
