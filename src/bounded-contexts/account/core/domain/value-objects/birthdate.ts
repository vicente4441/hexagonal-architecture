import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Birthdate {
  constructor(private readonly value: Date) {
    this.validate(value);
    this.value = value;
  }

  static create(birthdate: Date) {
    return new Birthdate(birthdate);
  }

  static fromString(birthDate: Date) {
    return new Birthdate(birthDate);
  }

  private validate(birthdate: Date) {
    if (isNaN(birthdate.getTime())) {
      throw new InvalidFormatException('Birthdate');
    }

    const birthdateRegex =
      /^(19|20)\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

    const convertBirthdate = new Date(birthdate).toISOString().split('T')[0];

    if (!birthdateRegex.test(convertBirthdate)) {
      throw new InvalidFormatException('Birthdate');
    }
  }

  toPrimitive() {
    return this.value;
  }
}
