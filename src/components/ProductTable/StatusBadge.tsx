import type { ProductStatus } from '../../types/product';
import { STATUS_CONFIG } from '../../utils/status';

interface StatusBadgeProps {
  status: ProductStatus;
}

export function StatusBadge({
  status,
}: StatusBadgeProps) {
  const { label, color } = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex max-w-full items-center justify-center rounded-full px-2.5 py-1 text-xs sm:px-3 sm:text-sm ${color}`}
    >
      {label}
    </span>
  );
}