import type { ProductType } from "../../types/product";
import { StatusBadge } from "./StatusBadge";

interface ProductRowProps {
    product: ProductType;
    onOpen: (product: ProductType) => void;
}

export function ProductMobileCard({
    product,
    onOpen,
}: ProductRowProps) {
    return (
        <article className='space-y-3 rounded-xl border p-4'>
            <div className='flex items-start justify-between gap-3'>
                <div className='min-w-0'>
                    <h3 className='truncate font-semibold'>{product.name}</h3>

                    <p className='text-sm text-gray-500'>{product.sku}</p>
                </div>

                <StatusBadge status={product.status} />
            </div>

            <div className='flex items-center justify-between gap-3'>
                <p className='text-sm text-gray-600'>
                    Ячейка: {product.location}
                </p>

                <button
                    onClick={() => onOpen(product)}
                    className='shrink-0 rounded-lg bg-black px-4 py-2 text-sm text-white'
                >
                    Открыть
                </button>
            </div>
        </article>
    );
}