export class WorkSchedule {
  constructor(
    public readonly days: string,
    public readonly hours: string,
  ) {}

  toString(): string {
    return `${this.days}, ${this.hours}`
  }
}
