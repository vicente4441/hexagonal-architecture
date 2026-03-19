import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Review } from '../../core/domain/review';
import { ReviewEntity } from '../database/write-models/review.entity';
import { Rating } from '../../core/domain/value-objects/rating';
import { Comment } from '../../core/domain/value-objects/comment';

export class ReviewMapper {
  static toDomain(review: ReviewEntity) {
    return Review.reconstitute(
      Uuid.fromString(review.id),
      Uuid.fromString(review.transmitterId),
      Uuid.fromString(review.receptorId),
      Uuid.fromString(review.orderId),
      Rating.fromString(review.rating),
      Comment.fromString(review.comment),
      review.createdAt,
    );
  }
}
