export interface IOrderCreatedMetadata {
  transmitterId: string;
  receptorId: string;
  productName: string;
  productListingType: string;
  transmitterUsername: string;
  status: string;
  createdAt: Date;
}
