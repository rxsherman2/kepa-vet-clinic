import { Entity } from './Entity'
import type { WorkSchedule } from './WorkSchedule'

export class Doctor extends Entity {
  constructor(
    id: string,
    public readonly name: string,
    public readonly specialty: string,
    public readonly experienceYears: number,
    public readonly schedule: WorkSchedule,
    public readonly languages: readonly string[],
    public readonly bio: string,
  ) {
    super(id)
  }

  get initials(): string {
    return this.name
      .replace(/^Dr\.\s*/, '')
      .split(' ')
      .map((part) => part[0])
      .join('')
  }

  get experienceLabel(): string {
    return `${this.experienceYears} ${this.experienceYears === 1 ? 'year' : 'years'}`
  }
}
