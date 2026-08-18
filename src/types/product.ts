export type ProductStatus =
  | 'ready'
  | 'storage'
  | 'assembly'
  | 'written-off';

export interface ProductType {
  id: number;
  sku: string;
  name: string;
  location: string;
  status: ProductStatus;
}

export type FilterStatus =
  | ProductStatus
  | 'all';