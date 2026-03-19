import { ReviewViewEntity } from 'src/bounded-contexts/reviews/infraestructure/database/read-models/review-view.entity';

export class ReviewResponseDto {
  constructor(
    readonly id: string,
    readonly receptorId: string,
    readonly transmitterId: string,
    readonly transmitterUsername: string,
    readonly rating: number,
    readonly comment: string,
    readonly orderStatus: string,
    readonly createdAt: Date,
  ) {}

  static fromView(review: ReviewViewEntity) {
    return new ReviewResponseDto(
      review.id,
      review.receptorId,
      review.transmitterId,
      review.transmitterUsername,
      review.rating,
      review.comment,
      review.orderStatus,
      review.createdAt,
    );
  }
}
