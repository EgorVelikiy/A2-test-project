import type { ProductType } from '../../types/product';
import { ProductMobileCard } from './ProductMobileRow';
import { ProductRow } from './ProductRow';

interface ProductTableProps {
  products: ProductType[];
  onOpen: (product: ProductType) => void;
}

export function ProductTable({
  products,
  onOpen,
}: ProductTableProps) {
  return (
    <>
      <div className='space-y-3 md:hidden'>
        {products.map((product) => (
          <ProductMobileCard
            key={product.id}
            product={product}
            onOpen={onOpen}
          />
        ))}
      </div>

      <div className='hidden overflow-x-auto md:block'>
        <table className='w-full min-w-[720px] table-fixed'>
          <thead>
            <tr className='border-b text-left'>
              <th className='w-[12%] p-3 sm:p-4'>SKU</th>

              <th className='w-[34%] p-3 sm:p-4'>Товар</th>

              <th className='w-[18%] p-3 sm:p-4'>Ячейка</th>

              <th className='w-[22%] p-3 text-center sm:p-4'>
                Статус
              </th>

              <th className='w-[120px] p-3 pr-0 text-right sm:p-4'></th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <ProductRow
                key={product.id}
                product={product}
                onOpen={onOpen}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}