export class CreateReviewCommand {
  constructor(
    readonly receptorId: string,
    readonly transmitterId: string,
    readonly orderId: string,
    readonly rating: number,
    readonly comment: string,
  ) {}
}
