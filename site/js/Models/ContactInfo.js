/** Domain entity for the gym's reachability facts (address, phone, email, socials). */
export class ContactInfo {
  constructor({ businessName = '', address, phone, email, instagramHandle, messengerHandle } = {}) {
    this.businessName = businessName;
    this.address = address;
    this.phone = phone;
    this.email = email;
    this.instagramHandle = instagramHandle;
    this.messengerHandle = messengerHandle;
  }

  getMapsQuery() {
    return encodeURIComponent(`${this.businessName}, ${this.address}`);
  }

  getInstagramUrl() {
    return this.instagramHandle ? `https://instagram.com/${this.instagramHandle}` : null;
  }

  getPhoneHref() {
    return this.phone ? `tel:${this.phone.replace(/[^\d+]/g, '')}` : null;
  }

  getEmailHref() {
    return this.email ? `mailto:${this.email}` : null;
  }
}
