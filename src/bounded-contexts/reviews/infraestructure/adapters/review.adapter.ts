import { InjectRepository } from '@nestjs/typeorm';
import { ReviewRepository } from '../../core/domain/ports/review-repository';
import { Review } from '../../core/domain/review';
import { ReviewEntity } from '../database/write-models/review.entity';
import { Repository } from 'typeorm';
import { ReviewMapper } from '../mappers/review.mapper';

export class ReviewAdapter extends ReviewRepository {
  constructor(
    @InjectRepository(ReviewEntity)
    private readonly reviewRepository: Repository<ReviewEntity>,
  ) {
    super();
  }

  async save(review: Review): Promise<void> {
    const reviewProps = review.toPrimitives();

    const reviewCreated = this.reviewRepository.create(reviewProps);

    await this.reviewRepository.save(reviewCreated);
  }

  async existingReviewForProduct(productId: string): Promise<boolean> {
    const review = await this.reviewRepository.findOneBy({
      orderId: productId,
    });

    console.log(review);

    return !!review;
  }

  async findByIdWithUserId(id: string, userId: string): Promise<Review | null> {
    const review = await this.reviewRepository.findOneBy({
      id,
      transmitterId: userId,
    });

    if (!review) return null;

    return ReviewMapper.toDomain(review);
  }

  async delete(id: string, userId: string): Promise<void> {
    await this.reviewRepository.softDelete({ id, transmitterId: userId });
  }
}
