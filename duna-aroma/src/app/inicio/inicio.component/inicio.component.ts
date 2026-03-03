import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
})
export class InicioComponent implements OnInit, OnDestroy {
  cantidad: number = 1;
  productos: Producto[] = []; // Empieza vacío
  
  modalAbierto = false;
  imagenSeleccionada: string = '';
  productoSeleccionado: Producto | null = null;

  // Guardamos la suscripción para evitar fugas de memoria
  private productosSub!: Subscription;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    // Nos conectamos al "canal" de productos del servicio
    this.productosSub = this.productoService.productos$.subscribe({
      next: (prods) => {
        this.productos = prods;
        console.log('Productos recibidos en inicio:', this.productos);
      },
      error: (err) => console.error('Error cargando productos:', err)
    });
  }

  ngOnDestroy(): void {
    // Muy importante cerrar la conexión al destruir el componente
    if (this.productosSub) {
      this.productosSub.unsubscribe();
    }
  }

  abrirModal(producto: Producto) {
    this.productoSeleccionado = producto;
    this.imagenSeleccionada = producto.img1;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.cantidad = 1;
  }

  cambiarImagen(url: string) {
    this.imagenSeleccionada = url;
  }
}