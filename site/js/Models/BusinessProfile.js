/** Domain entity for the gym's public-facing business identity (name, bio, trust signals). */
export class BusinessProfile {
  constructor({
    name,
    category,
    bio,
    priceRange,
    isVerified = false,
    ratingLabel,
    reviewCount,
    foundedDate,
    specialties = [],
  } = {}) {
    this.name = name;
    this.category = category;
    this.bio = bio;
    this.priceRange = priceRange;
    this.isVerified = isVerified;
    this.ratingLabel = ratingLabel;
    this.reviewCount = reviewCount;
    this.foundedDate = foundedDate;
    this.specialties = specialties;
  }

  formattedRating() {
    if (!this.ratingLabel) return null;
    return this.reviewCount ? `${this.ratingLabel} (${this.reviewCount} reviews)` : this.ratingLabel;
  }

  foundedYear() {
    return this.foundedDate ? new Date(this.foundedDate).getFullYear() : null;
  }
}
