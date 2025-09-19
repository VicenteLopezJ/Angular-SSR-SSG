// src/app/nosotros/nosotros.component.ts
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css'
})
export class Nosotros implements OnInit {
  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Sobre Nosotros | MiNegocio',
      description: 'Conoce a nuestro equipo, nuestra misión y los valores que nos definen como empresa.',
      url: 'http://localhost:4000/nosotros'
    });
  }
}