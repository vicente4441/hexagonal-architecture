export class UpdateReviewCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly comment: string,
  ) {}
}
