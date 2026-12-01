import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { Check, Plus, X } from 'lucide-react';
import type { MenuAddon } from '../data/menu';
import { formatPrice, formatRupiah } from '../data/menu';
import {
  activeVariantItem,
  addItemToCart,
  closeVariantModal,
  openOrderDrawer,
} from '../stores/orderStore';

export default function VariantModal() {
  const item = useStore(activeVariantItem);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [selectedAddons, setSelectedAddons] = useState<MenuAddon[]>([]);

  useEffect(() => {
    if (!item) return;
    setSelectedVariant(item.variants?.[0]);
    setSelectedAddons([]);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeVariantModal();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item]);

  if (!item) return null;

  const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + addonTotal;

  function toggleAddon(addon: MenuAddon) {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  }

  function handleConfirm() {
    if (!item) return;
    addItemToCart(item, selectedVariant, selectedAddons);
    closeVariantModal();
    openOrderDrawer();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-espresso-ink/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="variant-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeVariantModal();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-t-2xl border border-line-soft bg-porcelain sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-line-soft px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold text-roast-muted">{item.categoryLabel}</p>
            <h3
              id="variant-modal-title"
              className="mt-0.5 font-display text-2xl font-extrabold text-espresso-ink"
            >
              {item.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeVariantModal}
            aria-label="Tutup pilihan varian"
            className="rounded-full p-1.5 text-roast-muted hover:bg-sage-mist hover:text-espresso-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-sm text-roast-muted">{item.description}</p>

          {item.variants && item.variants.length > 0 && (
            <div>
              <p className="text-sm font-bold text-espresso-ink">
                Pilih Varian <span className="text-gula-aren">(Wajib)</span>
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {item.variants.map((variant) => {
                  const isChosen = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                        isChosen
                          ? 'border-pandan-deep bg-pandan-deep text-porcelain'
                          : 'border-line-soft bg-sage-mist/60 text-espresso-ink hover:border-pandan-deep/40'
                      }`}
                    >
                      <span>{variant}</span>
                      {isChosen && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {item.addons && item.addons.length > 0 && (
            <div>
              <p className="text-sm font-bold text-espresso-ink">
                Tambahan Ekstra <span className="text-roast-muted">(Opsional)</span>
              </p>
              <div className="mt-3 space-y-2.5">
                {item.addons.map((addon) => {
                  const isChecked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                        isChecked
                          ? 'border-pandan-deep bg-sage-mist text-pandan-deep'
                          : 'border-line-soft bg-porcelain text-espresso-ink hover:bg-sage-mist/50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded border ${
                            isChecked
                              ? 'border-pandan-deep bg-pandan-deep text-porcelain'
                              : 'border-roast-muted/40 bg-porcelain'
                          }`}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </span>
                        <span>{addon.name}</span>
                      </span>
                      <span className="price-num font-bold text-gula-aren">
                        +{formatPrice(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line-soft bg-sage-mist px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-roast-muted">Harga per porsi</p>
            <p className="price-num font-display text-xl font-extrabold text-espresso-ink">
              {formatRupiah(unitPrice)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-2 rounded-full bg-gula-aren px-5 py-3 text-sm font-bold text-porcelain transition-colors hover:bg-gula-aren-dark cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah ke Pesanan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
