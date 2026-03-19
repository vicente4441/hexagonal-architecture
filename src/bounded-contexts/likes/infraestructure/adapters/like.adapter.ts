import { InjectRepository } from '@nestjs/typeorm';
import { LikeRepository } from '../../core/domain/ports/like-repository';
import { Repository } from 'typeorm';
import { LikeEntity } from '../database/write-models/like.entity';
import { Like } from '../../core/domain/like';
import { LikeMapper } from '../mappers/like.mapper';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

export class LikeAdapter implements LikeRepository {
  constructor(
    @InjectRepository(LikeEntity)
    private readonly likeRepository: Repository<LikeEntity>,
  ) {}

  async save(like: Like) {
    const likeProps = like.toPrimitives();

    const likeCreated = this.likeRepository.create(likeProps);

    await this.likeRepository.save(likeCreated);
  }

  async exists(userId: string, productId: string): Promise<boolean> {
    const like = await this.likeRepository.findOne({
      where: {
        userId,
        productId,
      },
    });

    return !!like;
  }

  async delete(id: string) {
    await this.likeRepository.delete({ id });
  }

  async findByUserAndProduct(userId: string, productId: string): Promise<Like> {
    const like = await this.likeRepository.findOneBy({ userId, productId });

    if (!like) throw new NotFoundException('Like');

    return LikeMapper.toDomain(like);
  }
}
