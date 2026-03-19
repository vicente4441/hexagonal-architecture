import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';
import { RequiredFieldException } from 'src/bounded-contexts/shared/domain/exceptions/required-field-exception';

export class Password {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(password: string) {
    return new Password(password);
  }

  private validate(password: string) {
    if (!password) throw new RequiredFieldException('password');

    const regexPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])([A-Za-z\d$@$!%*?&]|[^ ]){8,}$/;

    if (!regexPassword.test(password))
      throw new InvalidFormatException('Contraseña invalida');
  }

  toString() {
    return this.value;
  }
}
