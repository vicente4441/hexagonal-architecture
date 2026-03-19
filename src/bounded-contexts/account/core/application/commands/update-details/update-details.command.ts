export class UpdateDetailsCommand {
  constructor(
    readonly id: string,
    readonly username: string,
    readonly gender: string,
  ) {}
}
