import { Review } from '../review';

export abstract class ReviewRepository {
  abstract save(review: Review): Promise<void>;
  abstract existingReviewForProduct(productId: string): Promise<boolean>;
  abstract delete(id: string, userId: string): Promise<void>;
  abstract findByIdWithUserId(
    id: string,
    userId: string,
  ): Promise<Review | null>;
}
