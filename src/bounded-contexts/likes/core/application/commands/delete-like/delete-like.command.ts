export class DeleteLikeCommand {
  constructor(
    readonly userId: string,
    readonly productId: string,
  ) {}
}
