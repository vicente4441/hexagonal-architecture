export class CreateAccountCommand {
  constructor(
    readonly username: string,
    readonly email: string,
    readonly birthdate: Date,
    readonly gender: string,
    readonly role: string,
    readonly password: string,
  ) {}
}
