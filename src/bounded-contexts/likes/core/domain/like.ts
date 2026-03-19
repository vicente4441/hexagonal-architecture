import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { LikeCreated } from './events/like-created';

export class Like extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private readonly userId: Uuid,
    private readonly productId: Uuid,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(id: Uuid, userId: Uuid, productId: Uuid, createdAt: Date) {
    const like = new Like(id, userId, productId, createdAt);

    like.addDomainEvent(
      new LikeCreated(id.toString(), userId.toString(), productId.toString()),
    );

    return like;
  }

  static hydrate(id: Uuid, userId: Uuid, productId: Uuid, createdAt: Date) {
    return new Like(id, userId, productId, createdAt);
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      userId: this.userId.toString(),
      productId: this.productId.toString(),
      createdAt: this.createdAt,
    };
  }
}
