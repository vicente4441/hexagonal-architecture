export interface IResponseOrderLookup {
  id: string;
  status: string;
}

export abstract class OrderLookupRepository {
  abstract findById(orderId: string): Promise<IResponseOrderLookup | null>;
  abstract save(order: IResponseOrderLookup): Promise<void>;
  abstract updateStatus(id: string, status: string): Promise<void>;
}
