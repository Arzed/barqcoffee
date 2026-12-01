import { Plus } from 'lucide-react';
import type { PairingCombo } from '../data/menu';
import { addComboToCart } from '../stores/orderStore';

interface ComboAddButtonProps {
  combo: PairingCombo;
}

export default function ComboAddButton({ combo }: ComboAddButtonProps) {
  return (
    <button
      type="button"
      onClick={() => addComboToCart(combo)}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-pandan-deep px-4 py-2.5 text-sm font-semibold text-porcelain transition-colors hover:bg-pandan-mid cursor-pointer"
    >
      <Plus className="h-4 w-4" aria-hidden="true" />
      <span>Tambah Paket ke Pesanan</span>
    </button>
  );
}
