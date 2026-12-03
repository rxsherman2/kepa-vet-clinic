import { Entity } from './Entity'
import type { IconName } from '../types'

const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

export class Service extends Entity {
  constructor(
    id: string,
    public readonly title: string,
    public readonly summary: string,
    public readonly description: string,
    public readonly includes: readonly string[],
    public readonly priceEur: number,
    public readonly priceIsFrom: boolean,
    public readonly durationMin: number,
    public readonly icon: IconName,
  ) {
    super(id)
  }

  /** "€35" or "from €120" */
  get formattedPrice(): string {
    const price = euro.format(this.priceEur)
    return this.priceIsFrom ? `from ${price}` : price
  }

  get formattedDuration(): string {
    return `about ${this.durationMin} min`
  }
}
