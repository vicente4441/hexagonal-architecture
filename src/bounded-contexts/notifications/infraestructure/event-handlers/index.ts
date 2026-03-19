import { OnOrderCreatedHandler } from './order/on-order-created.handler';
import { OnOrderStatusUpdatedHandler } from './order/on-order-status-updated.handler';

export const EventHandlers = [
  OnOrderStatusUpdatedHandler,
  OnOrderCreatedHandler,
];
