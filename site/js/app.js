import { BrandDataService } from './Services/BrandDataService.js';
import { NavController } from './Components/NavController.js';
import { ScrollReveal } from './Components/ScrollReveal.js';
import { LazyMap } from './Components/LazyMap.js';
import { StatusBadge } from './Components/StatusBadge.js';
import { ContactRenderer } from './Components/ContactRenderer.js';

class App {
  constructor() {
    this.brandDataService = new BrandDataService();
    this.components = [
      new NavController(),
      new ScrollReveal(),
      new LazyMap(),
      new StatusBadge({ brandDataService: this.brandDataService }),
      new ContactRenderer({ brandDataService: this.brandDataService }),
    ];
  }

  init() {
    document.documentElement.classList.add('js');
    this.components.forEach((component) => component.init());

    const yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }
}

new App().init();
