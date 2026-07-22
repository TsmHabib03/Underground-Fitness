/**
 * Paints phone/email/address/social facts from BrandDataService into any element
 * tagged with data-contact="<field>" — keeps contact facts DRY across the footer
 * and contact section instead of duplicating them in markup.
 */
export class ContactRenderer {
  constructor({ brandDataService, selector = '[data-contact]' } = {}) {
    this.brandDataService = brandDataService;
    this.elements = document.querySelectorAll(selector);
  }

  init() {
    if (!this.elements.length) return this;
    const contact = this.brandDataService.getContact();
    this.elements.forEach((el) => this.renderField(el, contact));
    return this;
  }

  renderField(el, contact) {
    const field = el.dataset.contact;
    const isLink = el.tagName === 'A';

    switch (field) {
      case 'phone':
        el.textContent = contact.phone;
        if (isLink) el.href = contact.getPhoneHref();
        break;
      case 'email':
        el.textContent = contact.email;
        if (isLink) el.href = contact.getEmailHref();
        break;
      case 'address':
        el.textContent = contact.address;
        break;
      case 'instagram':
        el.textContent = `@${contact.instagramHandle}`;
        if (isLink) el.href = contact.getInstagramUrl();
        break;
      case 'messenger':
        el.textContent = contact.messengerHandle;
        break;
      default:
        break;
    }
  }
}
