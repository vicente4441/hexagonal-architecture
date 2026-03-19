import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Rating } from './value-objects/rating';
import { Comment } from './value-objects/comment';
import { ReviewCreated } from './events/review-created';
import { ReviewUpdated } from './events/review-updated';
import { ReviewDeleted } from './events/review-deleted';

export class Review extends AggregateRoot {
  constructor(
    private readonly id: Uuid,
    private readonly transmitterId: Uuid,
    private readonly receptorId: Uuid,
    private readonly orderId: Uuid,
    private readonly rating: Rating,
    private comment: Comment,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(
    id: Uuid,
    transmitterId: Uuid,
    receptorId: Uuid,
    orderId: Uuid,
    rating: Rating,
    comment: Comment,
    createdAt: Date,
  ) {
    const review = new Review(
      id,
      transmitterId,
      receptorId,
      orderId,
      rating,
      comment,
      createdAt,
    );

    review.addDomainEvent(
      new ReviewCreated(id.toString(), {
        receptorId: receptorId.toString(),
        transmitterId: transmitterId.toString(),
        orderId: orderId.toString(),
        comment: comment.toString(),
        rating: rating.toPrimitive(),
        createdAt,
      }),
    );

    return review;
  }

  changeComment(comment: Comment) {
    this.comment = comment;

    this.addDomainEvent(
      new ReviewUpdated(this.id.toString(), this.comment.toString()),
    );
  }

  static reconstitute(
    id: Uuid,
    transmitterId: Uuid,
    receptorId: Uuid,
    orderId: Uuid,
    rating: Rating,
    comment: Comment,
    createdAt: Date,
  ) {
    return new Review(
      id,
      transmitterId,
      receptorId,
      orderId,
      rating,
      comment,
      createdAt,
    );
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      transmitterId: this.transmitterId.toString(),
      receptorId: this.receptorId.toString(),
      orderId: this.orderId.toString(),
      rating: this.rating.toPrimitive(),
      comment: this.comment.toString(),
      createdAt: this.createdAt,
    };
  }

  remove(transmitterId: Uuid) {
    this.addDomainEvent(
      new ReviewDeleted(this.id.toString(), transmitterId.toString()),
    );
  }
}
