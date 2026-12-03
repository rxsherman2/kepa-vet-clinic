export class Clinic {
  constructor(
    public readonly name: string,
    public readonly street: string,
    public readonly district: string,
    public readonly city: string,
    public readonly phone: string,
    public readonly email: string,
    public readonly hours: readonly { days: string; time: string }[],
  ) {}

  get fullAddress(): string {
    return `${this.street}, ${this.district}, ${this.city}`
  }

  get phoneHref(): string {
    return `tel:${this.phone.replace(/\s/g, '')}`
  }

  /** Google Maps embed that works without an API key. */
  get mapEmbedUrl(): string {
    return `https://www.google.com/maps?q=${encodeURIComponent(this.fullAddress)}&output=embed`
  }
}
