import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FindAllMineQuery } from './find-all-mine.query';
import { ProductViewRepository } from '../../ports/product-view.repository';
import { ProductResponseDto } from '../../dtos/product-response.dto';

@QueryHandler(FindAllMineQuery)
export class FindAllMineHandler implements IQueryHandler<FindAllMineQuery> {
  constructor(private readonly productViewRepository: ProductViewRepository) {}

  async execute(event: FindAllMineQuery) {
    const products = await this.productViewRepository.findAllMine(event.userId);

    const productWithLikes = products.map((p) => ({
      ...p,
      liked: false,
    }));

    return productWithLikes.map((p) => ProductResponseDto.fromView(p));
  }
}
