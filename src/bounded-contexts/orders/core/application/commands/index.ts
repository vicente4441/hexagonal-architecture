import { CreateOrderHandler } from './create-order/create-order.handler';
import { UpdateOrderHandler } from './update-order/update-order.handler';

export const CommandHandlers = [CreateOrderHandler, UpdateOrderHandler];
