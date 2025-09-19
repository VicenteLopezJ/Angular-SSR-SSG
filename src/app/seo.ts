// src/app/seo.service.ts
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { isPlatformServer } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  updateMetaTags(metaTags: {
    title: string;
    description: string;
    image?: string;
    url?: string;
  }) {
    if (isPlatformServer(this.platformId)) {
      this.titleService.setTitle(metaTags.title);
      this.metaService.updateTag({ name: 'description', content: metaTags.description });
      this.metaService.updateTag({ property: 'og:title', content: metaTags.title });
      this.metaService.updateTag({ property: 'og:description', content: metaTags.description });
      this.metaService.updateTag({ property: 'og:url', content: metaTags.url || '' });
      this.metaService.updateTag({ property: 'og:image', content: metaTags.image || '' });
      this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
      this.metaService.updateTag({ name: 'twitter:title', content: metaTags.title });
      this.metaService.updateTag({ name: 'twitter:description', content: metaTags.description });
      this.metaService.updateTag({ name: 'twitter:image', content: metaTags.image || '' });
    }
  }
}