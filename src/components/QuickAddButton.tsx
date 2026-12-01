import { Plus } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { addItemToCart, openOrderDrawer, openVariantModal } from '../stores/orderStore';

interface QuickAddButtonProps {
  itemId: string;
  variantTone?: 'primary' | 'light';
}

export default function QuickAddButton({
  itemId,
  variantTone = 'primary',
}: QuickAddButtonProps) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return null;

  const needsModal = Boolean(
    (item.variants && item.variants.length > 0) ||
      (item.addons && item.addons.length > 0)
  );

  function handleClick() {
    if (!item) return;
    if (needsModal) {
      openVariantModal(item);
    } else {
      addItemToCart(item);
      openOrderDrawer();
    }
  }

  const baseClass =
    variantTone === 'light'
      ? 'bg-porcelain text-pandan-deep hover:bg-sage-mist'
      : 'bg-pandan-deep text-porcelain hover:bg-pandan-mid';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${baseClass}`}
    >
      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{needsModal ? 'Pilih Varian' : 'Tambah'}</span>
    </button>
  );
}
