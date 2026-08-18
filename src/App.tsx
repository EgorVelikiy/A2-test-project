import { Header } from './components/Header/Header';
import { ProductCard } from './components/ProductCard/ProductCard';
import { ProductTable } from './components/ProductTable/ProductTable';

import { useProducts } from './hooks/useProducts';
import FilterSection from './components/FilterSection/FilterSection';

export default function App() {
  const {
    filteredProducts,
    readyProducts,
    search,
    setSearch,
    status,
    setStatus,
    selectedProduct,
    setSelectedProduct,
  } = useProducts();

  return (
    <div className='min-h-screen bg-gray-100 p-4 sm:p-8'>
      <div className='mx-auto max-w-6xl rounded-2xl bg-white p-4 shadow sm:p-6'>
        <Header
          total={filteredProducts.length}
          ready={readyProducts}
        />

        <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center'>
          <FilterSection
            search={search}
            status={status}
            onSearchChange={setSearch}
            onStatusChange={setStatus}
          />
        </div>

        <ProductTable
          products={filteredProducts}
          onOpen={setSelectedProduct}
        />

        {selectedProduct && (
          <ProductCard product={selectedProduct} />
        )}
      </div>
    </div>
  );
}