import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // necesario para ngModel
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
})
export class InicioComponent implements OnInit, OnDestroy {
  cantidad: number = 1;

  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Perfume Desert Wind',
      precio: 1200,
      genero: 'Hombre',
      familia: 'Fresco',
      esNuevo: true,
      enOferta: false,
      stock: 10,
      img1: 'assets/img/desert1.jpg', // imagen local
      img2: 'https://i.postimg.cc/Y0Y6dd54/D-NQ-NP-664434-MLA92795437653-092025-O.webp', // imagen externa
      link: 'https://i.postimg.cc/Y0Y6dd54/D-NQ-NP-664434-MLA92795437653-092025-O.webp'
    },
    {
      id: 2,
      nombre: 'Perfume Desert Night',
      precio: 1500,
      genero: 'Mujer',
      familia: 'Amaderado',
      esNuevo: false,
      enOferta: true,
      stock: 5,
      img1: 'https://postimg.cc/1VRVtr5P',
      img2: 'https://i.postimg.cc/Y0Y6dd54/D-NQ-NP-664434-MLA92795437653-092025-O.webp',
      link: 'https://i.postimg.cc/Y0Y6dd54/D-NQ-NP-664434-MLA92795437653-092025-O.webp'
    }
  ];

  modalAbierto = false;
  imagenSeleccionada: string = '';
  productoSeleccionado: Producto | null = null;

  private productosSub: any;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.productosSub = this.productoService.productos$.subscribe(prods => {
      this.productos = prods;
    });
  }

  ngOnDestroy(): void {
    this.productosSub.unsubscribe();
  }

  abrirModal(producto: Producto) {
    this.productoSeleccionado = producto;
    this.imagenSeleccionada = producto.img1;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }

  cambiarImagen(url: string) {
    this.imagenSeleccionada = url;
  }
}