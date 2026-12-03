import { Entity } from './Entity'
import type { IconName } from '../types'

export class Tip extends Entity {
  constructor(
    id: string,
    public readonly title: string,
    public readonly description: string,
    public readonly url: string,
    public readonly icon: IconName,
  ) {
    super(id)
  }

  get source(): string {
    return new URL(this.url).hostname
  }
}
