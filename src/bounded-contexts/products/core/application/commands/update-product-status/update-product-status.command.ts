export class UpdateProductStatusCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly status: string,
  ) {}
}
