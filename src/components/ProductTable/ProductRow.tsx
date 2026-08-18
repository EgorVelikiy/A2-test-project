import type { ProductType } from '../../types/product';
import { StatusBadge } from './StatusBadge';

interface ProductRowProps {
  product: ProductType;
  onOpen: (product: ProductType) => void;
}

export function ProductRow({
  product,
  onOpen,
}: ProductRowProps) {
  return (
    <tr className='border-b hover:bg-gray-50'>
      <td className='truncate p-3 sm:p-4'>{product.sku}</td>

      <td className='truncate p-3 sm:p-4'>{product.name}</td>

      <td className='truncate p-3 sm:p-4'>{product.location}</td>

      <td className='p-3 text-center sm:p-4'>
        <StatusBadge status={product.status} />
      </td>

      <td className='p-3 pr-0 text-right sm:p-4'>
        <button
          onClick={() => onOpen(product)}
          className='rounded-lg bg-black px-3 py-2 text-sm text-white sm:px-4'
        >
          Открыть
        </button>
      </td>
    </tr>
  );
}
