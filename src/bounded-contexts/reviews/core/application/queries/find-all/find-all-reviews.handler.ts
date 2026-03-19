import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ReviewViewRepository } from '../../ports/review-view-repository';
import { FindAllReviewsQuery } from './find-all-reviews.query';
import { ReviewResponseDto } from '../../dtos/review-response.dto';

@QueryHandler(FindAllReviewsQuery)
export class FindAllReviewsHandler implements IQueryHandler<FindAllReviewsQuery> {
  constructor(private readonly reviewViewRepository: ReviewViewRepository) {}

  async execute(query: FindAllReviewsQuery): Promise<any> {
    const reviews = await this.reviewViewRepository.findAll(query.userId);

    return reviews.map((r) => ReviewResponseDto.fromView(r));
  }
}
