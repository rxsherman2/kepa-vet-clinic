/** Base class for every domain object that has a stable identifier. */
export abstract class Entity {
  constructor(public readonly id: string) {}
}
