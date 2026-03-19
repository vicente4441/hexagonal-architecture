import { ILikeLookup } from '../interfaces/lookup/like-lookup.interface';

export abstract class LikeLookupRepository {
  abstract findById(id: string): Promise<ILikeLookup | null>;
  abstract findAllWithProductIds(
    userId: string,
    productIds: string[],
  ): Promise<string[]>;
  abstract save(like: ILikeLookup): Promise<void>;
  abstract remove(id: string): Promise<void>;
}
