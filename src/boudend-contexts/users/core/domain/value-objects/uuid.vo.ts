import { v4 } from 'uuid';

export class UserUuid {
  private readonly value: string;

  private constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  static generate(): UserUuid {
    return new UserUuid(v4());
  }

  static fromString(id: string): UserUuid {
    return new UserUuid(id);
  }

  toString(): string {
    return this.value;
  }

  private validate(uuid: string): void {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(uuid)) {
      throw new Error('Invalid UUID format');
    }
  }
}
