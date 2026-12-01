import { useStore } from '@nanostores/react';
import { ShoppingBag } from 'lucide-react';
import { cartCount, openOrderDrawer } from '../stores/orderStore';

export default function CartTrigger() {
  const count = useStore(cartCount);

  return (
    <button
      type="button"
      onClick={openOrderDrawer}
      className="inline-flex items-center gap-2 rounded-full bg-pandan-deep px-4 py-2 text-sm font-semibold text-porcelain transition-colors hover:bg-pandan-mid cursor-pointer"
      aria-label={`Buka daftar pesanan, ${count} item`}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      <span>Pesanan</span>
      <span
        className={`price-num inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold leading-none ${
          count > 0
            ? 'bg-gula-aren text-porcelain'
            : 'bg-pandan-mid text-pandan-muted'
        }`}
      >
        {count}
      </span>
    </button>
  );
}
