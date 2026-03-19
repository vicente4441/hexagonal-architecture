import { Order } from '../order';

export abstract class OrderRepository {
  abstract save(order: Order): Promise<void>;
  abstract existingProductOrder(
    transmitterId: string,
    productId: string,
  ): Promise<boolean>;
  abstract findByIdForReceptor(
    id: string,
    userId: string,
  ): Promise<Order | null>;
}
