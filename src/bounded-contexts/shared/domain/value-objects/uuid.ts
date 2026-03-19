import { v4 as UuidV4 } from 'uuid';
import { InvalidFormatException } from '../exceptions/invalid-format-exception';

export class Uuid {
  private constructor(private readonly value: string) {
    this.validate(value);
  }

  static generate(): Uuid {
    return new Uuid(UuidV4());
  }

  static fromString(id: string): Uuid {
    return new Uuid(id);
  }

  toString(): string {
    return this.value;
  }

  private validate(uuid: string): void {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(uuid)) {
      throw new InvalidFormatException('UUID');
    }
  }
}
