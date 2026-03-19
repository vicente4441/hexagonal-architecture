export class DeleteReviewCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
  ) {}
}
