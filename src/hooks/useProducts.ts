import { useMemo, useState } from 'react';

import { products } from '../data/products';

import type {
  FilterStatus,
  ProductType,
} from '../types/product';

export function useProducts() {
  const [search, setSearch] = useState('');

  const [status, setStatus] =
    useState<FilterStatus>('all');

  const [selectedProduct, setSelectedProduct] =
    useState<ProductType | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        product.sku
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === 'all' ||
        product.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const readyProducts = useMemo(
    () =>
      products.filter(
        (product) => product.status === 'ready'
      ).length,
    []
  );

  return {
    filteredProducts,
    readyProducts,
    search,
    setSearch,
    status,
    setStatus,
    selectedProduct,
    setSelectedProduct,
  };
}