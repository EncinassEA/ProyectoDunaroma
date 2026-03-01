import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../models/producto.model';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css'],
})
export class ProdutosComponent {
  @Input() productos: Producto[] = [];
}