import { InjectRepository } from '@nestjs/typeorm';
import { LikeLookupEntity } from '../database/read-models/like-lookup.entity';
import { In, Repository } from 'typeorm';
import { LikeLookupRepository } from '../../core/application/ports/like-lookup.repository';
import { ILikeLookup } from '../../core/application/interfaces/lookup/like-lookup.interface';

export class LikeLookupAdapter extends LikeLookupRepository {
  constructor(
    @InjectRepository(LikeLookupEntity)
    private readonly likeLookupRepository: Repository<LikeLookupEntity>,
  ) {
    super();
  }

  async findById(id: string) {
    return await this.likeLookupRepository.findOneBy({ id });
  }

  async findAllWithProductIds(
    userId: string,
    productIds: string[],
  ): Promise<string[]> {
    const likeLookups = await this.likeLookupRepository.find({
      where: { userId, productId: In(productIds) },
      select: ['productId'],
    });

    return likeLookups.map((l) => l.productId);
  }

  async remove(id: string): Promise<void> {
    await this.likeLookupRepository.delete(id);
  }

  async save(like: ILikeLookup): Promise<void> {
    const likeCreated = this.likeLookupRepository.create(like);

    await this.likeLookupRepository.save(likeCreated);
  }
}
