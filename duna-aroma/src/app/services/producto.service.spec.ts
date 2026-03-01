import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private productos: any[] = [
    { id: 1, nombre: 'VIP Black', precio: 2500, stock: 10 },
    { id: 2, nombre: '212 Men', precio: 2200, stock: 5 }
  ];

  obtenerProductos() {
    return this.productos;
  }

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }

}