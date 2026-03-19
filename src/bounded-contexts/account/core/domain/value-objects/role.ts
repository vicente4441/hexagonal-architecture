import { RoleType } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Role {
  private constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(role: string) {
    return new Role(role);
  }

  static fromString(role: string) {
    return new Role(role);
  }

  private validate(role: string) {
    if (!Object.values(RoleType).includes(role as RoleType))
      throw new InvalidFormatException('Role');
  }

  toString() {
    return this.value;
  }
}
