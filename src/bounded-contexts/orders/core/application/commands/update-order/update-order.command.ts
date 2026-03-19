export class UpdateOrderCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly status: string,
  ) {}
}
