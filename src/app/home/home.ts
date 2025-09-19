// src/app/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'MiNegocio | Soluciones Creativas',
      description: 'Ofrecemos soluciones innovadoras en diseño, tecnología y consultoría para impulsar tu negocio.',
      url: 'http://localhost:4000/'
    });
  }
}