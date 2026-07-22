export class LazyMap {
  constructor({ facadeId = 'map', rootMargin = '600px 0px' } = {}) {
    this.facade = document.getElementById(facadeId);
    this.rootMargin = rootMargin;
  }

  init() {
    if (!this.facade) return this;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            this.load();
          }
        },
        { rootMargin: this.rootMargin }
      );
      observer.observe(this.facade);
    } else {
      this.load();
    }
    return this;
  }

  load() {
    const frame = document.createElement('iframe');
    frame.src = this.facade.dataset.mapSrc;
    frame.title = 'Map showing the location of Underground Fitness';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;

    const holder = document.createElement('div');
    holder.className = 'map-frame';
    holder.appendChild(frame);
    this.facade.replaceWith(holder);
  }
}
