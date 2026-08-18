
interface HeaderProps {
  total: number;
  ready: number;
}

export function Header({ total, ready }: HeaderProps) {
  return (
    <header className='mb-8'>
      <h1 className='text-3xl font-bold'>WMS A2</h1>

      <p className='text-gray-500'>Товары</p>

      <div className='mb-6 mt-6 flex flex-col gap-2 rounded-xl bg-gray-100 p-4 sm:flex-row sm:gap-6'>
        <div>Всего товаров: {total}</div>

        <div>Готово к отгрузке: {ready}</div>
      </div>
    </header>
  );
}