import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';
import { BehaviorSubject } from 'rxjs';

// Importamos Storage de Firebase
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { storage } from '../app'; // <-- desde tu app.ts exportaste storage

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [
    { id: 1, nombre: 'VIP Black', precio: 2499, genero: 'Hombre', familia: 'Amaderado', esNuevo: true, enOferta: false, stock: 25, img1: '', img2: '' },
    { id: 2, nombre: 'VIP Gold', precio: 2799, genero: 'Mujer', familia: 'Cálido', esNuevo: false, enOferta: true, stock: 10, img1: '', img2: '' }
  ];

  private productosSubject = new BehaviorSubject<Producto[]>([...this.productos]);
  productos$ = this.productosSubject.asObservable();

  obtenerProductos() {
    return [...this.productos];
  }

  // Nuevo método: agrega producto con subida de imagen desde URL (base64 o URL de Firebase)
 async agregarProducto(producto: Producto) {
  // Asignamos ID y guardamos
  producto.id = this.productos.length + 1;
  this.productos.push(producto);
  this.productosSubject.next([...this.productos]); // notifica a InicioComponent
}
  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
    this.productosSubject.next([...this.productos]);
  }
  // producto.service.ts
actualizarProducto(producto: Producto) {
  const index = this.productos.findIndex(p => p.id === producto.id);
  if (index > -1) {
    this.productos[index] = producto;
    this.productosSubject.next([...this.productos]); // <--- crucial
  }
}

}