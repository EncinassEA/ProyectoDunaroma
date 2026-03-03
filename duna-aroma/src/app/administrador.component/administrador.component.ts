import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../services/producto.service';
import { Producto } from '../models/producto.model';

// Firebase
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

@Component({
  selector: 'app-administrador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './administrador.component.html',
  styleUrls: ['./administrador.component.css'],
})
export class AdministradorComponent {
  productos: Producto[] = [];
  productoActual: Producto | null = null;
  mostrarFormulario: boolean = false;
  imagenesSeleccionadas: File[] = [];

  constructor(private productoService: ProductoService) {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productos = this.productoService.obtenerProductos();
  }

 abrirFormularioNuevo() {
  this.productoActual = {
    id: 0,
    nombre: '',
    precio: 0,
    genero: 'Hombre',
    familia: 'Cálido',
    tipo: 'Eau de Parfum',
    contenido: 100, // <--- Verifica que sea minúscula
    esNuevo: false, // <--- SOLO UNA VEZ
    enOferta: false,
    stock: 0,
    img1: '',
    img2: ''
  };
  this.imagenesSeleccionadas = [];
  this.mostrarFormulario = true;
}
  cancelar() {
    this.mostrarFormulario = false;
    this.productoActual = null;
    this.imagenesSeleccionadas = [];
  }

  editarProducto(producto: Producto) {
    this.productoActual = { ...producto };
    this.mostrarFormulario = true;
  }

  eliminarProducto(id: number) {
    if (confirm('¿Deseas eliminar este producto?')) {
      this.productoService.eliminarProducto(id);
      this.cargarProductos();
    }
  }

  // ======================
  // Subida de imagen a Firebase
  // ======================
  async onImagenSeleccionada(event: any, index: number) {
    const file: File = event.target.files[0];
    if (!file) return;

    const tipo = file.type;
    if (tipo !== 'image/jpeg' && tipo !== 'image/png') {
      alert('Solo se permiten JPG o PNG');
      return;
    }

    this.imagenesSeleccionadas[index] = file;

    if (!this.productoActual) return;

    try {
      const storage = getStorage();
      const storageRef = ref(storage, `productos/${file.name}`);

      // Subir archivo a Firebase Storage
      await uploadBytes(storageRef, file);

      // Obtener URL pública
      const url = await getDownloadURL(storageRef);

      // Asignar URL al producto
      if (index === 0) this.productoActual.img1 = url;
      if (index === 1) this.productoActual.img2 = url;
    } catch (error) {
      console.error('Error subiendo la imagen a Firebase:', error);
    }
  }

  // ======================
  // Guardar producto
  // ======================
 guardarProducto() {
  if (!this.productoActual) return;

  if (this.productoActual.id === 0) {
    this.productoService.agregarProducto(this.productoActual); // <-- ya tiene URL
  } else {
    this.productoService.actualizarProducto(this.productoActual);
  }

  this.cargarProductos();
  this.mostrarFormulario = false;
  this.productoActual = null;
  this.imagenesSeleccionadas = [];
}
  // ======================
  // Mostrar preview temporal antes de subir
  // ======================
  getImagenURL(file: File | undefined): string {
    return file ? URL.createObjectURL(file) : '';
  }

  
}