import type { ProductType } from "../types/product";

export const products: ProductType[] = [
  {
    id: 1,
    sku: 'WB-001',
    name: 'Футболка базовая',
    location: 'A-14-02',
    status: 'ready',
  },
  {
    id: 2,
    sku: 'WB-002',
    name: 'Кроссовки',
    location: 'B-03-01',
    status: 'storage',
  },
  {
    id: 3,
    sku: 'WB-003',
    name: 'Рюкзак',
    location: 'B-05-02',
    status: 'assembly',
  },
  {
    id: 4,
    sku: 'WB-004',
    name: 'Кепка',
    location: 'A-12-04',
    status: 'written-off',
  },
  {
    id: 5,
    sku: 'WB-005',
    name: 'Толстовка',
    location: 'C-07-01',
    status: 'ready',
  },
];