export interface IResponseReview {
  id: string;
  receptorId: string;
  transmitterId: string;
  transmitterUsername: string;
  rating: number;
  comment: string;
  orderStatus: string;
  createdAt: Date;
}

export interface IReview {
  id: string;
  receptorId: string;
  transmitterId: string;
  transmitterUsername: string;
  rating: number;
  comment: string;
  orderStatus: string;
  createdAt: Date;
}

export abstract class ReviewViewRepository {
  abstract findAll(userId: string): Promise<IResponseReview[]>;
  abstract save(reviewView: IReview): Promise<IReview>;
  abstract updateAccountUsername(
    userId: string,
    username: string,
  ): Promise<void>;
  abstract remove(id: string, userId: string): Promise<void>;
  abstract update(id: string, comment: string): Promise<void>;
}
