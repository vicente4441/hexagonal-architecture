import { Like } from '../like';

export abstract class LikeRepository {
  abstract save(like: Like): Promise<void>;
  abstract exists(userId: string, productId: string): Promise<boolean>;
  abstract delete(id: string): Promise<void>;
  abstract findByUserAndProduct(
    userId: string,
    productId: string,
  ): Promise<Like>;
}
