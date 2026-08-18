import type { FilterStatus, ProductStatus } from '../types/product';

export const STATUS_CONFIG = {
  ready: {
    label: 'Готов к отгрузке',
    color: 'bg-green-100 text-green-700',
  },
  storage: {
    label: 'На хранении',
    color: 'bg-blue-100 text-blue-700',
  },
  assembly: {
    label: 'На сборке',
    color: 'bg-yellow-100 text-yellow-700',
  },
  'written-off': {
    label: 'Списан',
    color: 'bg-red-100 text-red-700',
  },
} as const satisfies Record<
  ProductStatus,
  {
    label: string;
    color: string
  }
>;

export const filterOptions: {
  value: FilterStatus;
  label: string;
  color: string;
}[] = [
    {
      value: 'all',
      label: 'Все',
      color: 'bg-gray-100 text-gray-700',
    },
    {
      value: 'ready',
      ...STATUS_CONFIG.ready,
    },
    {
      value: 'storage',
      ...STATUS_CONFIG.storage,
    },
    {
      value: 'assembly',
      ...STATUS_CONFIG.assembly,
    },
    {
      value: 'written-off',
      ...STATUS_CONFIG['written-off'],
    },
  ];

const FILTER_VALUES = new Set<FilterStatus>([
  'all',
  'ready',
  'storage',
  'assembly',
  'written-off',
]);

export const isFilterStatus = (
  value: string
): value is FilterStatus => FILTER_VALUES.has(value as FilterStatus);
