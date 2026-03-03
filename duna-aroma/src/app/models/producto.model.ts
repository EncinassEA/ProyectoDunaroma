export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  genero: 'Hombre' | 'Mujer' | 'Unisex';
  familia: 'Cálido' | 'Fresco' | 'Frutal' | 'Amaderado';
  esNuevo: boolean;
  enOferta: boolean;
  stock: number;
  img1: string;
  img2: string;
  link?: string;
  tipo?: string;      // Asegúrate de que esté
  contenido?: number; // Cambiamos mililitros por contenido
}