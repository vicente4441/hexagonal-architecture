export class CreateLikeCommand {
  constructor(
    readonly userId: string,
    readonly productId: string,
  ) {}
}
