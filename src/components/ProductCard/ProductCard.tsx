import type { ProductType } from '../../types/product';
import { STATUS_CONFIG } from '../../utils/status';

interface ProductCardProps {
  product: ProductType;
}

export function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <div className='mt-6 rounded-xl border p-4 sm:p-6'>
      <h2 className='mb-2 text-xl font-bold'>
        {product.name}
      </h2>

      <div className='flex flex-col gap-2'>
        <p>SKU: {product.sku}</p>

        <p>Ячейка: {product.location}</p>

        <p>Статус: {STATUS_CONFIG[product.status].label}</p>
      </div>
    </div>
  );
}