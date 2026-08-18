import type { FilterStatus } from "../../types/product";
import { filterOptions, isFilterStatus } from "../../utils/status";

interface FilterSectionProps {
    search: string;
    status: FilterStatus;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: FilterStatus) => void;
}

export default function FilterSection({ search, status, onSearchChange, onStatusChange }: FilterSectionProps) {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;

        if (isFilterStatus(value)) {
            onStatusChange(value);
        }
    };
    return (
        <>
            <input
                type='text'
                placeholder='Поиск по товару или SKU'
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className='h-12 w-full min-w-0 flex-1 rounded-lg border px-3'
            />
            <div className='group relative w-full sm:w-auto sm:shrink-0'>
                <select
                    value={status}
                    onChange={handleChange}
                    className='
                        h-12
                        w-full
                        min-w-0
                        appearance-none
                        rounded-lg
                        border
                        border-slate-200
                        bg-white
                        py-0
                        pl-3
                        pr-10
                        text-sm
                        text-slate-700
                        outline-none
                        transition
                        hover:border-slate-400
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-500/10
                        group-hover:border-slate-400
                        sm:min-w-[200px]
                        sm:w-auto
                    '
                >
                    {filterOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <span
                    aria-hidden='true'
                    className='
                        pointer-events-none
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        transition
                        group-hover:text-slate-600
                    '
                >
                    <svg
                        width='16'
                        height='16'
                        viewBox='0 0 16 16'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                    >
                        <path
                            d='M4 6L8 10L12 6'
                            stroke='currentColor'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </svg>
                </span>
            </div>
        </>
    );
}