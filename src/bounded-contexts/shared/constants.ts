export enum RoleType {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum NotificationType {
  ORDER_CREATED = 'ORDER_CREATED',
  ORDER_ACCEPTED = 'ORDER_ACCEPTED',
  ORDER_DECLINED = 'ORDER_DECLINED',
}

export enum ProductListingType {
  FREE = 'FREE',
  OPEN_TO_OFFERS = 'OPEN_TO_OFFERS',
  FOR_PRICE = 'FOR_PRICE',
}

export enum GenderType {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

export enum ProductStatus {
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
  SOLD = 'SOLD',
}

export enum OrderStatus {
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
  PENDING = 'PENDING',
}

export enum HTTPCode {
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  NOT_FOUND = 404,
  CONFLICT = 409,
}
