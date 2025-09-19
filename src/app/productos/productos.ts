// src/app/productos/productos.component.ts
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo'; // Corrected import path
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.html', // Make sure this is .html or .component.html
  styleUrl: './productos.css', // Make sure this is .scss or .component.scss
})
export class Productos implements OnInit {
  // Renamed from Productos to ProductosComponent for consistency
  productos = [
    {
      name: 'Software ERP Personalizado',
      description: 'Sistema de gestión empresarial a medida para optimizar procesos.',
      image:
        'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop',
    },
    {
      name: 'Plataforma de E-commerce',
      description: 'Solución completa para iniciar tu tienda online con todas las funciones.',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3NwpebCIBvxMgJfQEkocEGQwV9d0i_sc9Ew&s',
    },
    {
      name: 'App Móvil de Gestión',
      description:
        'Aplicación para iOS y Android que permite el control de proyectos desde cualquier lugar.',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuEcWT9FGCh9h1pj1MceUkH5XUErlBKrYwoQ&s',
    },
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Nuestros Productos | MiNegocio',
      description:
        'Descubre nuestra gama de productos digitales diseñados para impulsar el crecimiento de tu empresa.',
      image:
        'https://images.unsplash.com/photo-1556740738-b615d909564c?q=80&w=2070&auto=format&fit=crop', // Choose one representative image for the page's meta tag
      url: 'http://localhost:4200/productos',
    });
  }
}
