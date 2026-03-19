export class UpdatePasswordCommand {
  constructor(
    readonly id: string,
    readonly password: string,
  ) {}
}
