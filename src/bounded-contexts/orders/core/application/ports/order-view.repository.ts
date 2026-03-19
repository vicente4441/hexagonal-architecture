import { IOrderView } from '../interfaces/order-view.interface';

export abstract class OrderViewRepository {
  abstract findAll(userId: string): Promise<IOrderView[]>;
  abstract save(order: IOrderView): Promise<void>;
  abstract updateAccountUsername(id: string, username: string): Promise<void>;
  abstract updateStatus(id: string, status: string): Promise<void>;
}
