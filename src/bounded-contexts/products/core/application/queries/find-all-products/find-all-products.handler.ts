import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FindAllProductsQuery } from './find-all-products.query';
import { ProductViewRepository } from '../../ports/product-view.repository';
import { LikeLookupRepository } from '../../ports/like-lookup.repository';
import { ProductResponseDto } from '../../dtos/product-response.dto';

@QueryHandler(FindAllProductsQuery)
export class FindAllProductsHandler implements IQueryHandler<FindAllProductsQuery> {
  constructor(
    private readonly productRepository: ProductViewRepository,
    private readonly likeLookupRepository: LikeLookupRepository,
  ) {}

  async execute(query: FindAllProductsQuery) {
    const products = await this.productRepository.findAll();

    if (!query?.userId) {
      const productWithLikes = products.map((p) => ({
        ...p,
        liked: false,
      }));

      return productWithLikes.map((p) => ProductResponseDto.fromView(p));
    }

    const productIds = products.map((p) => p.id);
    const likedIds = await this.likeLookupRepository.findAllWithProductIds(
      query.userId,
      productIds,
    );
    const likedSet = new Set(likedIds);
    const productWithLikes = products.map((p) => ({
      ...p,
      liked: likedSet.has(p.id),
    }));

    console.log(products);

    return productWithLikes.map((p) => ProductResponseDto.fromView(p));
  }
}
