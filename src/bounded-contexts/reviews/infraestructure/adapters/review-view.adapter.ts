import { InjectRepository } from '@nestjs/typeorm';
import {
  IResponseReview,
  IReview,
  ReviewViewRepository,
} from '../../core/application/ports/review-view-repository';
import { Repository } from 'typeorm';
import { ReviewViewEntity } from '../database/read-models/review-view.entity';

export class ReviewViewAdapter extends ReviewViewRepository {
  constructor(
    @InjectRepository(ReviewViewEntity)
    private readonly reviewViewRepository: Repository<ReviewViewEntity>,
  ) {
    super();
  }

  async findAll(userId: string): Promise<IResponseReview[]> {
    return await this.reviewViewRepository.find({
      where: { receptorId: userId },
    });
  }

  async save(reviewView: IReview): Promise<IReview> {
    return await this.reviewViewRepository.save(reviewView);
  }

  async updateAccountUsername(userId: string, username: string): Promise<void> {
    await this.reviewViewRepository.update(
      { transmitterId: userId },
      { transmitterUsername: username },
    );
  }

  async update(id: string, comment: string): Promise<void> {
    await this.reviewViewRepository.update(id, { comment });
  }

  async remove(id: string, userId: string): Promise<void> {
    await this.reviewViewRepository.delete({ id, transmitterId: userId });
  }
}
