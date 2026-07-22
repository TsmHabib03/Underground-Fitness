import { BusinessProfile } from '../Models/BusinessProfile.js';
import { ContactInfo } from '../Models/ContactInfo.js';

/**
 * Single source of truth for brand facts (mirrors brand_config.json — this static
 * site has no fetch/build step, so the source-of-truth facts are ported here once
 * rather than duplicated across markup). Components read from this service instead
 * of hardcoding contact/profile facts in multiple places in the DOM.
 */
const BRAND_FACTS = Object.freeze({
  name: 'Underground Fitness',
  category: 'Gym / Physical Fitness Center',
  bio: 'Underground Fitness is the largest gym with the lowest prices in the South! Join our UG FAM to unlock your full potential and reach your fitness goals!',
  priceRange: '$',
  isVerified: true,
  ratingLabel: '100% recommend',
  reviewCount: 65,
  foundedDate: '2020-03-17',
  specialties: ['In-person classes'],
  operatingStatusLabel: 'Open now',
  address: "Lower Ground, Volet's Hotel & Resort, Emilio Aguinaldo Highway, Dasmariñas, Philippines, 4114",
  phone: '(046) 450 9197',
  email: 'undergroundgym13@gmail.com',
  instagramHandle: 'under.ground.fitness',
  messengerHandle: 'Underground Fitness',
});

export class BrandDataService {
  constructor(facts = BRAND_FACTS) {
    this.facts = facts;
    this.profile = new BusinessProfile(facts);
    this.contact = new ContactInfo({ businessName: facts.name, ...facts });
  }

  getProfile() {
    return this.profile;
  }

  getContact() {
    return this.contact;
  }

  getOperatingStatusLabel() {
    return this.facts.operatingStatusLabel;
  }
}
