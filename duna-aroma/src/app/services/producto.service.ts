import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  // Lista inicial de respaldo
 private productosIniciales: Producto[] = [
  { 
    id: 1, 
    nombre: 'Perfume Desert Wind', 
    precio: 1200, 
    genero: 'Hombre', 
    familia: 'Fresco',
    tipo: 'Eau de Parfum',
    contenido: 100, 
    esNuevo: true, 
    enOferta: false, 
    stock: 10, 
    // CORRECCIÓN: Aquí puse el link directo de tu imagen para que ya no salga rota
    img1: 'https://i.postimg.cc/J7FjDCZP/VIP.png', 
    img2: 'https://i.postimg.cc/Y0Y6dd54/D-NQ-NP-664434-MLA92795437653-092025-O.webp' 
   
  },
    {
    id: 2,
    nombre: 'Mi perfume nuevo de prueba', // El que creaste
    precio: 1500,
    genero: 'Mujer',
    familia: 'Amaderado',
    tipo: 'Eau de Parfum',
    contenido: 100,
    esNuevo: false,
    enOferta: true,
    stock: 5,
    // Usamos el mismo Enlace Directo para img1 e img2 para probar
    img1: 'https://i.postimg.cc/J7FjDCZP/VIP.png', // <--- Enlace Directo CORREGIDO
    img2: 'https://i.postimg.cc/J7FjDCZP/VIP.png' // <--- Enlace Directo CORREGIDO
  }
  ];

  private productos: Producto[] = [];
  // El BehaviorSubject es el que hace la magia de actualizar la pantalla automáticamente
  private productosSubject = new BehaviorSubject<Producto[]>([]);
  productos$ = this.productosSubject.asObservable();

  constructor() {
    this.cargarDeLocalStorage();
  }

  private cargarDeLocalStorage() {
    const data = localStorage.getItem('dunaroma_productos');
    if (data) {
      this.productos = JSON.parse(data);
    } else {
      this.productos = this.productosIniciales;
      this.guardarEnLocalStorage();
    }
    this.productosSubject.next([...this.productos]);
  }

  private guardarEnLocalStorage() {
    localStorage.setItem('dunaroma_productos', JSON.stringify(this.productos));
  }

  obtenerProductos() {
    return [...this.productos];
  }

  agregarProducto(producto: Producto) {
    // Generamos un ID único basado en el tiempo actual
    producto.id = Date.now(); 
    this.productos.push(producto);
    this.actualizarEstado();
  }

  actualizarProducto(productoActualizado: Producto) {
    const index = this.productos.findIndex(p => p.id === productoActualizado.id);
    if (index !== -1) {
      this.productos[index] = productoActualizado;
      this.actualizarEstado();
    }
  }

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
    this.actualizarEstado();
  }

  private actualizarEstado() {
    this.guardarEnLocalStorage();
    this.productosSubject.next([...this.productos]); // Notifica a todos los componentes
  }
}