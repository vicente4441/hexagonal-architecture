export class UpdateEmailCommand {
  constructor(
    readonly id: string,
    readonly email: string,
  ) {}
}
