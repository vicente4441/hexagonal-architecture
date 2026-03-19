import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Like } from '../../core/domain/like';
import { LikeEntity } from '../database/write-models/like.entity';

export class LikeMapper {
  static toDomain(like: LikeEntity) {
    return Like.hydrate(
      Uuid.fromString(like.id),
      Uuid.fromString(like.userId),
      Uuid.fromString(like.productId),
      like.createdAt,
    );
  }
}
