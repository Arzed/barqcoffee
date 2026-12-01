import { useEffect, useMemo, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatRupiah } from '../data/menu';
import { STORE_INFO } from '../data/store';
import {
  cartCount,
  cartItems,
  cartTotal,
  clearCart,
  closeOrderDrawer,
  isDrawerOpen,
  openOrderDrawer,
  removeFromCart,
  updateQty,
} from '../stores/orderStore';

export default function OrderDrawer() {
  const items = useStore(cartItems);
  const open = useStore(isDrawerOpen);
  const count = useStore(cartCount);
  const total = useStore(cartTotal);

  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeOrderDrawer();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const orderSummaryText = useMemo(() => {
    if (items.length === 0) return '';
    const lines = items.map((entry, idx) => {
      const variantStr = entry.variant ? ` (${entry.variant})` : '';
      const addonStr =
        entry.addons.length > 0
          ? ` + ${entry.addons.map((a) => a.name).join(', ')}`
          : '';
      const subtotal = formatRupiah(entry.unitPrice * entry.qty);
      return `${idx + 1}. ${entry.name}${variantStr}${addonStr} x${entry.qty} — ${subtotal}`;
    });

    const noteLine = customerNote.trim()
      ? `\nCatatan/Meja: ${customerNote.trim()}`
      : '';

    return `Halo ${STORE_INFO.name}, saya ingin memesan:\n${lines.join(
      '\n'
    )}\n\nTotal: ${formatRupiah(total)}${noteLine}`;
  }, [items, total, customerNote]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      orderSummaryText
    )}`;
  }, [orderSummaryText]);

  async function handleCopy() {
    if (!orderSummaryText) return;
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  }

  return (
    <>
      {/* Floating compact bottom bar when cart has items */}
      {count > 0 && !open && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto max-w-md px-4">
          <button
            type="button"
            onClick={openOrderDrawer}
            className="flex w-full items-center justify-between rounded-full bg-pandan-deep px-5 py-3.5 text-porcelain shadow-lg transition-colors hover:bg-pandan-mid cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-sm font-bold">
              <ShoppingBag className="h-4 w-4 text-jahe-brass" aria-hidden="true" />
              <span className="price-num">{count} item dipilih</span>
            </span>
            <span className="flex items-center gap-2 text-sm font-extrabold">
              <span className="price-num text-jahe-brass">{formatRupiah(total)}</span>
              <span className="rounded-full bg-gula-aren px-3 py-1 text-xs text-porcelain">
                Lihat
              </span>
            </span>
          </button>
        </div>
      )}

      {/* Slide-over drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-espresso-ink/55"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOrderDrawer();
          }}
        >
          <aside className="flex h-full w-full max-w-md flex-col border-l border-line-soft bg-porcelain">
            <div className="flex items-center justify-between border-b border-line-soft px-5 py-4">
              <div>
                <h2
                  id="order-drawer-title"
                  className="font-display text-xl font-extrabold text-espresso-ink"
                >
                  Daftar Pesanan
                </h2>
                <p className="price-num text-xs font-medium text-roast-muted">
                  {count} item di catatan pesanan
                </p>
              </div>
              <button
                type="button"
                onClick={closeOrderDrawer}
                aria-label="Tutup daftar pesanan"
                className="rounded-full p-2 text-roast-muted hover:bg-sage-mist hover:text-espresso-ink cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-mist text-pandan-deep">
                  <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-espresso-ink">
                  Belum ada pesanan
                </h3>
                <p className="mt-1.5 text-sm text-roast-muted">
                  Pilih kopi, roti bakar, atau makanan dari daftar menu untuk mulai menyusun pesanan.
                </p>
                <a
                  href="#menu"
                  onClick={closeOrderDrawer}
                  className="mt-5 rounded-full bg-pandan-deep px-5 py-2.5 text-sm font-semibold text-porcelain hover:bg-pandan-mid"
                >
                  Lihat Menu
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                  {items.map((entry) => (
                    <div
                      key={entry.key}
                      className="rounded-xl border border-line-soft bg-sage-mist/60 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base font-bold text-espresso-ink">
                            {entry.name}
                          </p>
                          {entry.variant && (
                            <p className="text-xs font-medium text-pandan-deep">
                              Varian: {entry.variant}
                            </p>
                          )}
                          {entry.addons.length > 0 && (
                            <p className="text-xs text-roast-muted">
                              Ekstra: {entry.addons.map((a) => a.name).join(', ')}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(entry.key)}
                          aria-label={`Hapus ${entry.name}`}
                          className="rounded-lg p-1 text-roast-muted hover:bg-porcelain hover:text-gula-aren cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-line-soft bg-porcelain px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateQty(entry.key, -1)}
                            aria-label={`Kurangi jumlah ${entry.name}`}
                            className="rounded-full p-1 text-espresso-ink hover:bg-sage-mist cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="price-num min-w-5 text-center text-sm font-bold text-espresso-ink">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(entry.key, 1)}
                            aria-label={`Tambah jumlah ${entry.name}`}
                            className="rounded-full p-1 text-espresso-ink hover:bg-sage-mist cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="price-num font-display text-base font-extrabold text-gula-aren">
                          {formatRupiah(entry.unitPrice * entry.qty)}
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="order-note-input"
                      className="block text-xs font-bold text-espresso-ink"
                    >
                      Nama / Nomor Meja / Catatan (Opsional)
                    </label>
                    <input
                      id="order-note-input"
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="Contoh: Budi, Meja 4, es jangan terlalu banyak"
                      className="mt-1.5 w-full rounded-xl border border-line-soft bg-porcelain px-3.5 py-2.5 text-sm text-espresso-ink placeholder:text-roast-muted"
                    />
                  </div>
                </div>

                <div className="space-y-3 border-t border-line-soft bg-sage-mist px-5 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-roast-muted">
                      Total Estimasi
                    </span>
                    <span className="price-num font-display text-2xl font-extrabold text-espresso-ink">
                      {formatRupiah(total)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-soft bg-porcelain px-4 py-2.5 text-xs font-bold text-espresso-ink transition-colors hover:border-pandan-deep cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-pandan-deep" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Salin Pesanan</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-soft bg-porcelain px-4 py-2.5 text-xs font-bold text-roast-muted transition-colors hover:text-gula-aren cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Kosongkan</span>
                    </button>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gula-aren px-5 py-3 text-sm font-bold text-porcelain transition-colors hover:bg-gula-aren-dark"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Pesan via WhatsApp</span>
                  </a>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
