/**
 * Renders the "open now" pill from BrandDataService instead of computing a live
 * clock — the brand facts give a status label, not a real hourly schedule, so
 * this stays a static render rather than fabricating 24/7 hours.
 */
export class StatusBadge {
  constructor({ brandDataService, selector = '[data-open-status]' } = {}) {
    this.brandDataService = brandDataService;
    this.elements = document.querySelectorAll(selector);
  }

  init() {
    if (!this.elements.length) return this;
    this.render();
    return this;
  }

  render() {
    const label = this.brandDataService.getOperatingStatusLabel();
    this.elements.forEach((el) => {
      const target = el.querySelector('[data-open-status-time]');
      if (target) target.textContent = label;
    });
  }
}
